const cvePosts = [
  {
    id: 'CVE-2026-159571',
    project: 'Argo CD',
    severity: 'High',
    score: '8.2',
    date: '2026-12-15',
    desc: 'Extension proxy forwarded client-supplied user group and target cluster headers to backends, letting users without groups forge group membership and redirect backends to attacker-controlled cluster URLs.',
    url: 'https://github.com/argoproj/argo-cd/security/advisories/GHSA-fjhc-m6c2-3224',
    aliases: ['GHSA-fjhc-m6c2-3224'],
    references: [
      {
        label: 'VulnCheck advisory',
        url: 'https://www.vulncheck.com/advisories/argo-cd-2.9.0-before-3.4.19-3.5.0-before-3.5.13-and-3.6.0-before-3.6.7-header-spoofing-via-proxy-extensions',
      },
      {
        label: 'Argo CD v3.6.7 release notes',
        url: 'https://github.com/argoproj/argo-cd/releases/tag/v3.6.7',
      },
    ],
    coverage: [
      {
        outlet: 'tl;dr daily news',
        url: 'https://tldrdailynews.com/news/cybersecurity/cybersecurity/argo-cd-patches-header-spoofing-flaw-in-proxy-extensions-fv2zntwhaj',
      },
      {
        outlet: 'Ostorlab',
        url: 'https://blog.ostorlab.co/argo-cd-repo-server-rce-symlinks-cve-2026-159562.html',
      },
    ],
  },
  {
    id: 'CVE-2026-159573',
    project: 'Argo CD',
    severity: 'Moderate',
    score: '4.9',
    date: '2026-10-07',
    desc: 'Extension proxy RBAC omitted the application namespace when applications-in-any-namespace was enabled, allowing cross-namespace extension access within the same project.',
    url: 'https://github.com/argoproj/argo-cd/security/advisories/GHSA-g3ff-q88g-chrj',
    aliases: ['GHSA-g3ff-q88g-chrj'],
    references: [
      {
        label: 'VulnCheck advisory',
        url: 'https://www.vulncheck.com/advisories/argo-cd-2.7.0-before-3.3.15-3.4.0-before-3.4.10-3.5.0-before-3.5.4-and-3.6.0-rc1-proxy-extension-rbac-bypass-ignoring-application-namespace',
      },
      {
        label: 'Argo CD v3.5.4 release notes',
        url: 'https://github.com/argoproj/argo-cd/releases/tag/v3.5.4',
      },
    ],
    coverage: [
      {
        outlet: 'Suriq',
        url: 'https://suriq.io/blog/argo-cd-coordinated-security-release-four-critical',
      },
      {
        outlet: 'Maborak Technologies',
        url: 'https://www.maborak.com/blog/argo-cd-october-2026-security-releases',
      },
      {
        outlet: 'tl;dr daily news',
        url: 'https://tldrdailynews.com/news/technology/technology/argo-cd-patches-proxy-extension-rbac-bypass-flaw-n3d2xrhk54',
      },
    ],
  },
  {
    id: 'CVE-2026-7646',
    project: 'Langflow',
    severity: 'Critical',
    score: '9.6',
    date: '2026-11-17',
    desc: 'Authenticated MCP resource path traversal allowed server file reads, including the JWT signing secret; the reported impact includes forged tokens and account takeover. Langflow scores this impact 9.6; IBM scores the file-read impact 6.5.',
    url: 'https://github.com/langflow-ai/langflow/security/advisories/GHSA-95rw-c7w3-xh7f',
    aliases: ['GHSA-95rw-c7w3-xh7f'],
    references: [
      {
        label: 'IBM CVE bulletin (6.5)',
        url: 'https://www.ibm.com/support/pages/node/7282147',
      },
      {
        label: 'AhnLab security roundup',
        url: 'https://asec.ahnlab.com/en/95159/',
      },
    ],
  },
  {
    id: 'CVE-2026-100609',
    project: 'Flowise',
    severity: 'High',
    score: '7.6',
    date: '2026-09-10',
    desc: "Cross-workspace credential IDOR allowed authenticated users to decrypt and use other workspaces' OpenAI or ElevenLabs API keys by supplying a foreign credential UUID.",
    url: 'https://github.com/FlowiseAI/Flowise/security/advisories/GHSA-27w2-26m5-x82c',
    aliases: ['GHSA-27w2-26m5-x82c'],
    coverage: [
      {
        outlet: 'CSIRT Toscana',
        url: 'https://csirt.regione.toscana.it/flowiseai-poc-pubbliche-per-lo-sfruttamento-di-6-vulnerabilita-al03-260928-csirt-ita/',
      },
      {
        outlet: 'Severity Daily',
        url: 'https://severitydaily.com/flowise-cve-2026-100606-sso-invitation-token-self-validated-repository-archived/',
      },
      {
        outlet: 'The Loop',
        url: 'https://theloop.techdani.cc/posts/the-patch-2026-09-27',
      },
      {
        outlet: 'Agenccy.ai',
        url: 'https://agenccy.ai/news/flowise-six-cves-patched-version-none/',
      },
      {
        outlet: '365TRUST',
        url: 'https://365trust.me/flowiseai-poc-pubbliche-per-lo-sfruttamento-di-6-vulnerabilita-al03-260928-csirt-ita/',
      },
    ],
  },
  {
    id: 'CVE-2026-9277',
    project: 'shell-quote',
    severity: 'High',
    score: '8.1',
    date: '2026-05-22',
    desc: 'Shell command injection via unescaped newlines in quote() object .op values',
    url: 'https://github.com/ljharb/shell-quote/security/advisories/GHSA-w7jw-789q-3m8p',
  },
  {
    id: 'CVE-2026-7874',
    project: 'Langflow',
    severity: 'Critical',
    score: '9.1',
    date: '2026-06-30',
    desc: 'Weak and reversible key derivation for credential encryption exposed all stored API keys, database passwords, and OAuth tokens once the secret key was obtained.',
    url: 'https://www.ibm.com/support/pages/node/7278447',
    references: [
      {
        label: 'IBM Security Bulletin',
        url: 'https://www.ibm.com/support/pages/node/7278447',
      },
    ],
  },
  {
    id: 'CVE-2026-44007',
    project: 'vm2',
    severity: 'Critical',
    score: '9.1',
    date: '2026-05-01',
    desc: 'Sandbox escape to arbitrary OS command execution when NodeVM is created with nesting: true',
    url: 'https://github.com/patriksimek/vm2/security/advisories/GHSA-8hg8-63c5-gwmx',
    coverage: [
      {
        outlet: 'The Hacker News',
        url: 'https://web.archive.org/web/20260507045951/https://thehackernews.com/2026/05/vm2-nodejs-library-vulnerabilities.html',
      },
      {
        outlet: 'CSO Online',
        url: 'https://web.archive.org/web/20260508055352/https://www.csoonline.com/article/4168568/13-new-critical-holes-in-javascript-sandbox-allow-execution-of-arbitrary-code.html',
      },
      {
        outlet: 'ThreatAft',
        url: 'https://threataft.com/articles/vm2-nodejs-sandbox-escape-vulnerabilities-cve-2026',
      },
      {
        outlet: 'GBHackers',
        url: 'https://web.archive.org/web/20260507092707/https://gbhackers.com/critical-vm2-node-js-library-flaws/',
      },
      {
        outlet: 'CyberPress',
        url: 'https://cyberpress.org/critical-vm2-vulnerabilities-enable-arbitrary-code-execution-attacks/',
      },
      {
        outlet: 'Mena CyberWire',
        url: 'https://menacyberwire.com/post/12-critical-sandbox-escape-flaws-in-vm2-node-js-library-enable-arbitrary-code-execution',
      },
    ],
  },
  {
    id: 'CVE-2026-33760',
    project: 'Langflow',
    severity: 'High',
    score: '8.8',
    date: '2026-04-11',
    desc: 'IDOR/BOLA in seven monitor API endpoints allowed unauthorized read, write, and delete operations on sessions, messages, build artifacts, and LLM transaction logs.',
    url: 'https://github.com/langflow-ai/langflow/security/advisories/GHSA-9c59-2mvc-vfr8',
  },
  {
    id: 'CVE-2026-33309',
    project: 'Langflow',
    severity: 'Critical',
    score: '10.0',
    date: '2026-03-15',
    desc: 'Arbitrary file write via path traversal in the v2 file upload API enabled remote code execution through a multipart filename bypass.',
    url: 'https://github.com/langflow-ai/langflow/security/advisories/GHSA-g2j9-7rj2-gm6c',
    downstreamIds: [
      {
        label: 'IBM CVE-2026-4502',
        refs: [
          {
            tag: '[1]',
            url: 'https://www.ibm.com/support/pages/node/7271101',
            title: 'IBM Langflow OSS bulletin',
          },
          {
            tag: '[2]',
            url: 'https://www.ibm.com/support/pages/node/7271097',
            title: 'IBM Langflow Desktop bulletin',
          },
        ],
      },
    ],
    coverage: [
      {
        outlet: 'SANS @Risk Newsletter',
        url: 'https://www.sans.org/newsletters/at-risk/xxvi-13',
      },
      {
        outlet: 'SingCERT Security Bulletin',
        url: 'https://isomer-user-content.by.gov.sg/36/0bd72b6b-eb30-49d4-aba4-f136d5d20ba9/25_Mar_2026.pdf',
      },
      {
        outlet: 'Cyble Weekly Vulnerabilities Report',
        url: 'https://cyble.com/blog/cyble-weekly-vulnerabilities-report-apr-01/',
      },
      {
        outlet: 'Endor Labs',
        url: 'https://www.endorlabs.com/vulnerability/cve-2026-33309',
      },
    ],
  },
  {
    id: 'CVE-2026-33484',
    project: 'Langflow',
    severity: 'High',
    score: '7.5',
    date: '2026-02-28',
    desc: 'Unauthenticated IDOR on the image download endpoint allowed cross-tenant exfiltration via flow_id enumeration and missing ownership checks.',
    url: 'https://github.com/langflow-ai/langflow/security/advisories/GHSA-7grx-3xcx-2xv5',
    downstreamIds: [
      {
        label: 'IBM CVE-2026-4503',
        refs: [
          {
            tag: '[1]',
            url: 'https://www.ibm.com/support/pages/node/7270882',
            title: 'IBM Langflow OSS bulletin',
          },
          {
            tag: '[2]',
            url: 'https://www.ibm.com/support/pages/node/7271099',
            title: 'IBM Langflow Desktop bulletin',
          },
        ],
      },
    ],
    coverage: [
      {
        outlet: 'Heise Security',
        url: 'https://www.heise.de/en/news/Patch-now-Malicious-code-attacks-on-AI-tool-Langflow-observed-11226962.html',
      },
    ],
  },
  {
    id: 'CVE-2026-28786',
    project: 'Open WebUI',
    severity: 'Moderate',
    score: '4.3',
    date: '2026-01-10',
    desc: 'Path traversal in audio transcription endpoint leaking server filesystem paths via error messages',
    url: 'https://github.com/open-webui/open-webui/security/advisories/GHSA-vvxm-vxmr-624h',
    coverage: [
      {
        outlet: 'SentinelOne Vulnerability Database',
        url: 'https://www.sentinelone.com/vulnerability-database/cve-2026-28786/',
      },
      {
        outlet: 'NVD',
        url: 'https://nvd.nist.gov/vuln/detail/CVE-2026-28786',
      },
    ],
  },
]

module.exports = { cvePosts }
