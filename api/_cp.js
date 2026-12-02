// Fetches competitive programming stats. Shared by api/cp.js (the live endpoint)
// and scripts/update-cp.mjs (which saves the last good result to src/data/cp.json).
//
// LeetCode has no official API. This calls the same GraphQL endpoint its own
// website uses, which can change or block requests at any time, so every source
// fails soft: it returns null and the page falls back to the last saved result.

export const LEETCODE_USER = "seun-17";
export const CODEFORCES_USER = "mrhavoc";

const YEAR = 366 * 86400;
const lastYear = (calendar) => {
  const cutoff = Date.now() / 1000 - YEAR;
  return Object.fromEntries(Object.entries(calendar).filter(([ts]) => Number(ts) >= cutoff));
};

const timeout = () => AbortSignal.timeout(8000);

export async function fetchLeetCode(username = LEETCODE_USER) {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "content-type": "application/json", referer: "https://leetcode.com" },
      body: JSON.stringify({
        query: `query($u:String!){
          matchedUser(username:$u){
            profile{ranking}
            submitStatsGlobal{acSubmissionNum{difficulty count}}
            userCalendar{ streak totalActiveDays submissionCalendar }
          }
          allQuestionsCount{difficulty count}
          userContestRanking(username:$u){ rating globalRanking attendedContestsCount topPercentage }
        }`,
        variables: { u: username },
      }),
      signal: timeout(),
    });
    const { data } = await res.json();
    if (!data?.matchedUser) return null;
    const solved = Object.fromEntries(
      data.matchedUser.submitStatsGlobal.acSubmissionNum.map((d) => [d.difficulty, d.count]),
    );
    const total = Object.fromEntries(data.allQuestionsCount.map((d) => [d.difficulty, d.count]));
    const contest = data.userContestRanking;
    return {
      username,
      solved: solved.All ?? 0,
      easy: solved.Easy ?? 0,
      medium: solved.Medium ?? 0,
      hard: solved.Hard ?? 0,
      total: { easy: total.Easy, medium: total.Medium, hard: total.Hard, all: total.All },
      rank: data.matchedUser.profile.ranking ?? null,
      // null until you've entered a contest
      rating: contest ? Math.round(contest.rating) : null,
      contests: contest?.attendedContestsCount ?? 0,
      activeDays: data.matchedUser.userCalendar?.totalActiveDays ?? 0,
      streak: data.matchedUser.userCalendar?.streak ?? 0,
      // { "<unix day>": submissions }, last year only
      calendar: lastYear(JSON.parse(data.matchedUser.userCalendar?.submissionCalendar || "{}")),
    };
  } catch {
    return null;
  }
}

export async function fetchCodeforces(handle = CODEFORCES_USER) {
  try {
    const res = await fetch(`https://codeforces.com/api/user.info?handles=${handle}`, {
      signal: timeout(),
    });
    const json = await res.json();
    if (json.status !== "OK") return null;
    const u = json.result[0];

    // Codeforces has no heat map data, so build one from the submission list.
    const subRes = await fetch(`https://codeforces.com/api/user.status?handle=${handle}`, {
      signal: timeout(),
    });
    const subs = (await subRes.json()).result ?? [];
    const calendar = {};
    const solved = new Set();
    const cutoff = Date.now() / 1000 - YEAR;
    for (const sub of subs) {
      if (sub.creationTimeSeconds >= cutoff) {
        const day = sub.creationTimeSeconds - (sub.creationTimeSeconds % 86400);
        calendar[day] = (calendar[day] ?? 0) + 1;
      }
      if (sub.verdict === "OK") solved.add(`${sub.problem.contestId}${sub.problem.index}`);
    }
    return {
      handle: u.handle,
      // both missing until you've entered a rated contest
      rating: u.rating ?? null,
      maxRating: u.maxRating ?? null,
      rank: u.rank ?? null,
      solved: solved.size,
      calendar,
    };
  } catch {
    return null;
  }
}

export async function fetchCp() {
  const [leetcode, codeforces] = await Promise.all([fetchLeetCode(), fetchCodeforces()]);
  return { leetcode, codeforces, updated: new Date().toISOString() };
}
