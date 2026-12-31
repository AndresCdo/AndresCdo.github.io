/**
 * Public figures quoted on more than one page. Change a count here and every
 * page follows. Each figure carries the link where a visitor can count it again.
 */
const starexecRepo = 'https://github.com/StarExecMiami/StarExec';

export const starexec = {
  repo: starexecRepo,
  /** Month the counts below were last read from GitHub. */
  countedOn: 'December 2026',
  commits: {
    value:  '2,200+',
    source: 'Commit history on GitHub',
    href:   `${starexecRepo}/commits/containerised?author=AndresCdo`,
  },
  mergedPullRequests: {
    value:  '300+',
    source: 'Pull requests on GitHub',
    href:   `${starexecRepo}/pulls?q=is%3Apr+is%3Amerged+author%3AAndresCdo`,
  },
} as const;
