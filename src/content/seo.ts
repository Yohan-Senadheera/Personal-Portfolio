// Page text for search engines and the "Common questions" section under each tool.
// Used by functions/_middleware.ts (first HTML) and src/pages/tools/ToolLayout.tsx (the page), so both say the same.

export type Faq = { q: string; a: string };
export type SeoPage = {
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  category?: string; // schema.org applicationCategory, tools only
  faq: Faq[];
};

export const SITE = "https://yohan.is-a.dev";

export const SEO: Record<string, SeoPage> = {
  "/tools": {
    name: "Free tools",
    title: "Free SRE and DevOps tools",
    description:
      "Free browser tools for Kubernetes, Prometheus SLOs and TLS certificates, plus everyday tools for salary, loans and trips. Nothing you enter leaves your browser.",
    h1: "Free SRE and DevOps tools",
    intro:
      "Small tools for problems I kept running into as an SRE: a pod that will not start, alerts that page for nothing, and a certificate chain that works in the browser but not in curl. Every tool runs in your browser and nothing you paste is uploaded.",
    faq: [],
  },
  "/tools/pod-doctor": {
    name: "Pod Doctor",
    title: "Pod Doctor: Kubernetes pod troubleshooter for kubectl describe",
    description:
      "Why is my Kubernetes pod Pending, CrashLoopBackOff, ImagePullBackOff or OOMKilled? Paste kubectl describe pod and get the cause and the next commands. Free, runs in your browser.",
    h1: "Pod Doctor: why is my Kubernetes pod failing?",
    intro:
      "Paste the output of kubectl describe pod. Pod Doctor reads the state, exit codes and events, explains the cause in plain English and gives the next kubectl commands to run.",
    category: "DeveloperApplication",
    faq: [
      {
        q: "What does “0/3 nodes are available: insufficient cpu” mean?",
        a: "The scheduler found no node with enough unreserved CPU for the pod's requests. Requests are what a pod reserves, not what it uses, so a node can look idle and still be full. Lower the request, add a node, or free reserved capacity.",
      },
      {
        q: "How do I find out why a pod is in CrashLoopBackOff?",
        a: "Run kubectl logs <pod> --previous to see the output of the container that crashed, and kubectl describe pod <pod> for its exit code. Exit 1 is usually an application error, 127 means the command was not found, and 137 means the process was killed, for example for going over its memory limit or after failing its liveness probe.",
      },
      {
        q: "What is the difference between ErrImagePull and ImagePullBackOff?",
        a: "ErrImagePull is the failed pull itself. ImagePullBackOff means Kubernetes is waiting before it tries again. The first “Failed to pull image” event has the real reason: a wrong tag, missing credentials, a rate limit, or no network path to the registry.",
      },
      {
        q: "Why is my pod OOMKilled with exit code 137?",
        a: "The container used more memory than its limit, so the kernel killed it. Raise the limit or reduce memory use. For JVM and Node.js apps, check that the heap size fits inside the container limit.",
      },
      {
        q: "Why is my pod Running but not ready?",
        a: "The container is up, but its readiness probe is not passing, so it receives no Service traffic. Check the probe's path, port and timing, and the pod's events.",
      },
      {
        q: "Is it safe to paste my kubectl output here?",
        a: "The output is read in your browser and is not uploaded or stored.",
      },
    ],
  },
  "/tools/slo-alerts": {
    name: "SLO → Alert Rules",
    title: "SLO burn-rate alert generator for Prometheus",
    description:
      "Turn an SLO into an error budget and ready-to-paste multi-window, multi-burn-rate Prometheus alert rules or a PrometheusRule. Free, runs in your browser.",
    h1: "SLO to Prometheus burn-rate alert rules",
    intro:
      "Enter an SLO and your request metric. You get the error budget and multi-window, multi-burn-rate alerts as a Prometheus rules file or a PrometheusRule for the Prometheus Operator.",
    category: "DeveloperApplication",
    faq: [
      {
        q: "How much downtime does a 99.9% SLO allow?",
        a: "Over 30 days, 99.9% allows 43.2 minutes of full downtime, 99.95% allows 21.6 minutes and 99.99% allows about 4.3 minutes.",
      },
      {
        q: "What is a burn rate?",
        a: "How fast you are spending the error budget. A burn rate of 1 uses exactly the whole budget by the end of the SLO window. A burn rate of 14.4 over one hour spends 2% of a 30-day budget.",
      },
      {
        q: "Why use two windows in one alert?",
        a: "The long window shows that a real part of the budget has gone. The short window shows that it is still happening, so the alert stops soon after the problem does.",
      },
      {
        q: "Which windows and burn rates does it use?",
        a: "For a 30-day SLO: 14.4 over 1h and 5m, and 6 over 6h and 30m to page; 3 over 1d and 2h, and 1 over 3d and 6h to open a ticket. They follow the “Alerting on SLOs” chapter of the Google SRE Workbook.",
      },
    ],
  },
  "/tools/cert-inspector": {
    name: "Cert Inspector",
    title: "PEM certificate chain checker: missing intermediate, order, expiry",
    description:
      "Paste PEM certificates to check expiry, SANs and keys, find a missing intermediate or wrong chain order, and get the fixed bundle. Runs in your browser, nothing is uploaded.",
    h1: "Certificate chain inspector",
    intro:
      "Paste one or more PEM certificates or a CSR. The inspector checks each signature, the order of the chain, expiry, SANs and key strength, then gives you the fixed bundle and the openssl commands.",
    category: "DeveloperApplication",
    faq: [
      {
        q: "Why does my certificate work in the browser but not in curl?",
        a: "The server is often not sending an intermediate certificate. Browsers can cache or fetch it, but curl and most other clients only use what the server sends plus their trusted roots. Send the leaf followed by every intermediate.",
      },
      {
        q: "What is the right order for a certificate bundle?",
        a: "The server's own (leaf) certificate first, then the intermediate that signed it, then the next one up. The root is not needed, because clients use their own trusted copy.",
      },
      {
        q: "Does the common name (CN) still matter?",
        a: "Browsers and most TLS clients ignore the CN and check the subjectAltName (SAN) list, so every hostname must be in the SANs.",
      },
      {
        q: "Are my certificates uploaded?",
        a: "No. They are read in your browser. Never paste a private key into any website; if you do it here it is ignored and you get a warning.",
      },
    ],
  },
  "/tools/salary-lk": {
    name: "Take-home Salary",
    title: "Sri Lanka salary calculator: take-home after EPF and APIT",
    description:
      "Calculate your monthly take-home salary in Sri Lanka after EPF and APIT tax, see employer EPF and ETF, and compare up to three job offers. Uses the IRD tax table.",
    h1: "Sri Lanka take-home salary calculator (EPF, ETF, APIT)",
    intro:
      "Enter your basic salary and allowances to see what reaches your bank account each month after EPF and APIT, what your employer pays into EPF and ETF, and how up to three offers compare.",
    category: "FinanceApplication",
    faq: [
      {
        q: "How is take-home salary calculated in Sri Lanka?",
        a: "Gross salary minus 8% EPF (on the part that counts for EPF) minus APIT tax. On a basic salary of Rs. 250,000 with no allowances, that is Rs. 20,000 EPF and Rs. 8,000 APIT, so about Rs. 222,000.",
      },
      {
        q: "From what salary do I pay APIT?",
        a: "With the IRD table used here, regular monthly pay up to Rs. 150,000 has no APIT. Above that, the rate rises in steps from 6% to 36%.",
      },
      {
        q: "What does the employer pay?",
        a: "12% to EPF and 3% to ETF, on top of your salary. They are not deducted from your pay.",
      },
      {
        q: "Do allowances count for EPF?",
        a: "It depends on the allowance and your contract, so the calculator lets you include or exclude them.",
      },
    ],
  },
  "/tools/loan-rate": {
    name: "Loan True Rate",
    title: "Flat rate to effective interest rate calculator: loans and leases",
    description:
      "Convert a flat interest rate to the real yearly rate. See what a loan or vehicle lease really costs, including fees, and compare offers side by side.",
    h1: "Flat rate to real interest rate: loan and lease calculator",
    intro:
      "Enter the amount, term, quoted rate and fees of a loan or lease. You get the real yearly rate on a reducing balance, the total cost, and a side-by-side comparison of offers.",
    category: "FinanceApplication",
    faq: [
      {
        q: "Why is a flat rate higher than it looks?",
        a: "A flat rate charges interest on the full original amount for the whole term, even though you have already paid part of it back. A 12% flat rate over 5 years is really about 20% on a reducing balance.",
      },
      {
        q: "How do fees change the rate?",
        a: "Upfront fees mean you receive less money but repay the same amount, so the real rate goes up. The calculator shows the rate with and without fees.",
      },
      {
        q: "Which loan is cheaper?",
        a: "For the same amount and term, compare the real yearly rate including fees, not the quoted rate or the monthly payment alone.",
      },
    ],
  },
  "/tools/split": {
    name: "Trip Splitter",
    title: "Trip expense splitter: who pays whom, no sign-up",
    description:
      "Split group trip expenses. Add who paid for what and get a short list of transfers to settle up. No sign-up, one share link.",
    h1: "Trip expense splitter: who pays whom",
    intro:
      "Add the people and what each one paid. You see who owes money, who gets money back, and a short list of transfers that settles everything. Share it with one link.",
    category: "UtilitiesApplication",
    faq: [
      {
        q: "Do my friends need an account?",
        a: "No. There is no sign-up. Send the share link or paste the result into a chat.",
      },
      {
        q: "Can an expense be split between only some people?",
        a: "Yes. Choose who shares each expense, and only those people are charged.",
      },
      {
        q: "Where is the data kept?",
        a: "In your browser and in the share link. Anyone who has the link can see the expenses in it.",
      },
    ],
  },
};
