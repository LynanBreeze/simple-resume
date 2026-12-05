<script>
  import rawTranslations from "./translations.json";
  import { resumeData, linksMap } from "./data";
  import { tick, onMount } from "svelte";

  const parseQuery = (searchString) => {
    const searchItems = searchString.slice(1).split("&");
    const query = {};
    searchItems.forEach((item) => {
      const [key, value] = item.split("=");
      query[key] = value;
    });
    return query;
  };

  let print = false;
  const languages = Object.keys(resumeData);
  const queryLocale = parseQuery(location.search).locale || "";
  let locale = languages.includes(queryLocale)
    ? queryLocale
    : languages.includes("en")
      ? "en"
      : languages[0];

  $: data = resumeData[locale];
  $: translations = rawTranslations[locale];
  $: if (locale) {
    document.title = `${data.expectedJob}-${data.name}`;
    document.documentElement.setAttribute("lang", locale);
  }

  const switchLocale = (targetLocale) => {
    if (targetLocale !== locale) {
      locale = targetLocale;
      const newUrl = new URL(location.href);
      newUrl.search = `?locale=${targetLocale}`;
      window.history.replaceState({}, null, newUrl.href);
      document.documentElement.setAttribute("lang", targetLocale);
    }
  };

  const printPage = async () => {
    print = true;
    await tick();
    window.print();
  };

  const htmlToMarkdown = (html) => {
    const documentFragment = new DOMParser().parseFromString(html, "text/html");

    const convertLinks = (text) => {
      let result = text;
      Object.keys(linksMap).forEach((key) => {
        const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        result = result.replace(
          new RegExp(escapedKey, "g"),
          `[${key}](${linksMap[key]})`
        );
      });
      return result;
    };

    const convertNode = (node, insideLink = false) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent || "";
        return insideLink ? text : convertLinks(text);
      }

      if (node.nodeType !== Node.ELEMENT_NODE) {
        return "";
      }

      const element = node;
      const isLink = insideLink || element.tagName.toLowerCase() === "a";
      const content = Array.from(element.childNodes)
        .map((child) => convertNode(child, isLink))
        .join("");

      switch (element.tagName.toLowerCase()) {
        case "a":
          return `[${content}](${element.getAttribute("href") || ""})`;
        case "b":
        case "strong":
          return `**${content}**`;
        case "i":
        case "em":
          return `*${content}*`;
        case "br":
          return "\n";
        default:
          return content;
      }
    };

    return Array.from(documentFragment.body.childNodes)
      .map((node) => convertNode(node))
      .join("");
  };

  const markdownContent = (content) => {
    return htmlToMarkdown(content || "");
  };

  const markdownList = (items = []) =>
    items.map((item) => `- ${markdownContent(item)}`).join("\n");

  const resumeToMarkdown = () => {
    const lines = [
      `# ${data.name}`,
      "",
      `**${data.expectedJob}** · ${data.yearsOfExperience}`,
      "",
      `${data.currentCity}${data.currentStatus ? ` · ${data.currentStatus}` : ""}`,
      "",
      `- ${translations.phone}: ${data.phoneNumber.replace("****", data.magicCode)}`,
      `- ${translations.email}: [${data.email}](mailto:${data.email})`,
    ];

    if (data.introduction) {
      lines.push("", markdownContent(data.introduction));
    }

    if (data.skillTags?.length) {
      lines.push("", data.skillTags.map((tag) => `\`${tag}\``).join(" · "));
    }

    lines.push("", `## ${translations.workedCompanies}`);
    data.workedCompanies.forEach((company) => {
      const companyName = company.link
        ? `[${markdownContent(company.name)}](${company.link})`
        : markdownContent(company.name);
      lines.push(
        "",
        `### ${companyName}${company.jobTitle ? ` — ${markdownContent(company.jobTitle)}` : ""}`,
        `${company.dateRange}${company.dateRangeYears ? ` · ${company.dateRangeYears}` : ""}`
      );
      if (company.type) lines.push(`_${markdownContent(company.type)}_`);
      if (company.tags?.length)
        lines.push(
          `${translations.tags}: ${company.tags.map((tag) => `\`${tag}\``).join(" · ")}`
        );
      company.projects.forEach((project) => {
        if (project.description)
          lines.push("", `**${markdownContent(project.description)}**`);
        if (project.duties?.length) lines.push("", markdownList(project.duties));
      });
    });

    if (data.projects?.length) {
      lines.push("", `## ${translations.projects}`);
      data.projects.forEach((project) => {
        const projectTitle = project.link
          ? `[${markdownContent(project.title)}](${project.link})`
          : markdownContent(project.title);
        lines.push("", `### ${projectTitle}`);
        if (project.dateRange) lines.push(project.dateRange);
        if (project.description)
          lines.push("", markdownContent(project.description));
        if (project.duties?.length) lines.push("", markdownList(project.duties));
      });
    }

    lines.push("", `## ${translations.education}`);
    data.education.forEach((education) => {
      lines.push(
        "",
        `### ${markdownContent(education.name)} — ${markdownContent(education.degree)}`,
        `${education.dateRange}${education.major ? ` · ${markdownContent(education.major)}` : ""}`
      );
    });

    if (data.certificates?.items?.length) {
      lines.push(
        "",
        `## ${translations.certificates}`,
        "",
        markdownList(data.certificates.items)
      );
    }
    if (data.languages?.items?.length) {
      lines.push(
        "",
        `## ${translations.languages}`,
        "",
        markdownList(data.languages.items)
      );
    }

    lines.push(
      "",
      `## ${translations.links}`,
      "",
      data.links.items
        .map((link) => `- [${markdownContent(link.title)}](${link.href})`)
        .join("\n")
    );

    return `${lines.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
  };

  let exported = false;
  let exportTimer;

  const exportMarkdown = () => {
    const safeName = (data.name || "resume")
      .replace(/[\\/:*?"<>|]+/g, "-")
      .trim();
    const blob = new Blob([resumeToMarkdown()], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${safeName}-${locale}.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    exported = true;
    clearTimeout(exportTimer);
    exportTimer = setTimeout(() => {
      exported = false;
    }, 1500);
  };

  let isDark = false;

  const applyTheme = (dark, persist = false) => {
    isDark = dark;
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    if (persist) {
      try {
        localStorage.setItem("resume-theme", dark ? "dark" : "light");
      } catch {}
    }
  };

  const toggleTheme = () => {
    applyTheme(!isDark, true);
  };

  onMount(() => {
    const handleBeforePrint = () => {
      print = true;
    };
    const handleAfterPrint = () => {
      print = false;
    };
    addEventListener("beforeprint", handleBeforePrint);
    addEventListener("afterprint", handleAfterPrint);

    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem("resume-theme");
    } catch {}
    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme === "dark");
    } else {
      isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    return () => {
      removeEventListener("beforeprint", handleBeforePrint);
      removeEventListener("afterprint", handleAfterPrint);
    };
  });

  const displayUrl = (url = "") =>
    url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const formatContentLink = (html = "") => {
    const keys = Object.keys(linksMap);
    if (!keys.length) return html;

    const pattern = new RegExp(`(${keys.map(escapeRegExp).join("|")})`, "g");
    const doc = new DOMParser().parseFromString(html, "text/html");

    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent || "";
        if (!pattern.test(text)) return;
        pattern.lastIndex = 0;
        const frag = doc.createDocumentFragment();
        let lastIndex = 0;
        let match;
        while ((match = pattern.exec(text)) !== null) {
          if (match.index > lastIndex) {
            frag.appendChild(doc.createTextNode(text.slice(lastIndex, match.index)));
          }
          const key = match[0];
          const anchor = doc.createElement("a");
          anchor.className = "content-link";
          anchor.href = linksMap[key];
          anchor.target = "_blank";
          anchor.rel = "noreferrer";
          anchor.textContent = key;
          frag.appendChild(anchor);
          lastIndex = match.index + key.length;
        }
        if (lastIndex < text.length) {
          frag.appendChild(doc.createTextNode(text.slice(lastIndex)));
        }
        node.parentNode?.replaceChild(frag, node);
        return;
      }
      if (
        node.nodeType === Node.ELEMENT_NODE &&
        node.tagName.toLowerCase() !== "a"
      ) {
        Array.from(node.childNodes).forEach(walk);
      }
    };

    Array.from(doc.body.childNodes).forEach(walk);
    return doc.body.innerHTML;
  };
</script>

<div class={`content-wrapper ${locale}`}>
  <main class="content">
    <header class="header">
      <div class="header-toolbar no-print">
        <div class="toolbar-top">
          <div class="switch-locale">
            {#each languages as language, index}
              <button
                type="button"
                class={`locale-item ${locale === language ? "active" : ""}`}
                on:click={() => switchLocale(language)}
                >{resumeData[language]["language"]}</button
              >
              {#if index !== languages.length - 1}
                <span class="locale-sep" aria-hidden="true">/</span>
              {/if}
            {/each}
          </div>
          <button
            type="button"
            class="theme-btn"
            on:click={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
          >
            {#if isDark}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" /><path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" /><path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
              </svg>
            {:else}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            {/if}
          </button>
        </div>
        <div class="header-actions">
          <button class="action-btn" type="button" on:click={printPage}>
            {translations.print}
          </button>
          <button
            class={`action-btn ${exported ? "exported" : ""}`}
            type="button"
            on:click={exportMarkdown}
          >
            {exported
              ? locale === "zh"
                ? "已导出"
                : "Exported"
              : translations.exportMd}
          </button>
        </div>
      </div>
      <div class="avatar-name">
        {#if data.avatarUrl}
          <a href={data.avatarLink} target="_blank" rel="noreferrer"
            ><img class="avatar" src={data.avatarUrl} alt={data.name} /></a
          >
        {/if}
        <div class="right">
          <div class="name-row">
            <h1 class="name">{data.name}</h1>
            {#if data.currentStatus}
              <span class="status">{data.currentStatus}</span>
            {/if}
          </div>
          <div class="role-row">
            <span class="expected-job">{data.expectedJob}</span>
            {#if data.yearsOfExperience}
              <span class="meta-dot" aria-hidden="true">·</span>
              <span class="years-of-experience">{data.yearsOfExperience}</span>
            {/if}
          </div>
        </div>
      </div>
      <div class="header-item header-meta">
        {#if data.currentCity}
          <span class="meta-item">
            <svg
              class="meta-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{data.currentCity}</span>
          </span>
          <span class="meta-dot" aria-hidden="true">·</span>
        {/if}
        <span class="meta-item">
          <span class="mgr-1">{translations["phone"]}:</span><a
            class="phone-number content-link"
            href={`tel:${data.phoneNumber}`}>{data.phoneNumber}</a
          >{#if print}
            <a
              class="phone-number content-link print"
              href={`tel:${data.phoneNumber.replace("****", data.magicCode)}`}
              >{data.phoneNumber.replace("****", data.magicCode)}</a
            >
          {/if}
        </span>
        <span class="meta-dot" aria-hidden="true">·</span>
        <span class="meta-item">
          <span class="mgr-1">{translations.email}:</span><a
            class="content-link email"
            href={`mailto:${data.email}`}>{data.email}</a
          >
        </span>
      </div>
      {#if data.introduction}
        <p class="header-item introduction content-text">
          {@html data.introduction}
        </p>
      {/if}
      {#if data.skillTags && data.skillTags.length}
        <div class="header-item">
          <ul class="tags">
            {#each data.skillTags as tag}
              <li class="tag">{tag}</li>
            {/each}
          </ul>
        </div>
      {/if}
    </header>

    <div class="body">
      <section class="section">
        <h2 class="section-title">
          <span>{translations.workedCompanies}</span>
        </h2>
        <div>
          {#each data.workedCompanies as workedCompany}
            <article class="company-item">
              <div class="title-date">
                <div class="left">
                  <div class="title-group">
                    <h3 class="ex-title">
                      {#if workedCompany.link}
                        <a
                          class="content-link"
                          href={workedCompany.link}
                          target="_blank"
                          rel="noreferrer">{workedCompany.name}</a
                        >
                      {:else}
                        <span>{workedCompany.name}</span>
                      {/if}
                      {#if workedCompany.type}
                        <span class="ex-subtitle">{workedCompany.type}</span>
                      {/if}
                    </h3>
                    {#if workedCompany.jobTitle}
                      <div class="subtitle">{workedCompany.jobTitle}</div>
                    {/if}
                  </div>
                </div>
                <div class="date-range">
                  <span class="range">{workedCompany.dateRange}</span><br />
                  <span class="years">{workedCompany.dateRangeYears}</span>
                </div>
              </div>

              {#if workedCompany.tags && workedCompany.tags.length}
                <ul class="tags">
                  {#each workedCompany.tags as experienceTag}
                    <li class="tag">{experienceTag}</li>
                  {/each}
                </ul>
              {/if}
              <div class="projects">
                {#each workedCompany.projects as project}
                  <div class="project-item">
                    {#if project.description}
                      <p class="description">{project.description}</p>
                    {/if}
                    <ul class="duties content-text">
                      {#each project.duties as duty}
                        <li class="list-item">
                          <div class="item-content">
                            <span>{@html formatContentLink(duty)}</span>
                          </div>
                        </li>
                      {/each}
                    </ul>
                  </div>
                {/each}
              </div>
            </article>
          {/each}
        </div>
      </section>

      {#if data.projects && data.projects.length}
        <section class="section">
          <h2 class="section-title"><span>{translations.projects}</span></h2>
          <div class="projects">
            {#each data.projects as project}
              <article class="project-item">
                <div class="title-date">
                  <h3 class="title">
                    {#if project.link}
                      <a
                        class="content-link"
                        href={project.link}
                        target="_blank"
                        rel="noreferrer">{project.title}</a
                      >
                    {:else}
                      {@html project.title}
                    {/if}
                  </h3>
                  {#if project.dateRange}
                    <div class="date-range">
                      <span class="range">{project.dateRange}</span>
                    </div>
                  {/if}
                </div>
                {#if project.description}
                  <p class="description">{project.description}</p>
                {/if}
                <ul class="duties">
                  {#each project.duties as duty}
                    <li class="list-item content-text">
                      <div class="item-content">
                        <span>{@html formatContentLink(duty)}</span>
                      </div>
                    </li>
                  {/each}
                </ul>
              </article>
            {/each}
          </div>
        </section>
      {/if}

      <section class="section">
        <h2 class="section-title">
          <span>{translations.education}</span>
        </h2>
        <div>
          {#each data.education as education}
            <article class={`education-item ${locale}`}>
              <div class="title-date">
                <div class="left">
                  <h3 class="ex-title">{education.name}</h3>
                  <span class="ex-subtitle">{education.degree}</span>
                </div>
                <div class="date-range">
                  <span class="range">{education.dateRange}</span>
                </div>
              </div>
              <div class="subtitle">
                {education.major}
              </div>
            </article>
          {/each}
        </div>
      </section>

      {#if data.certificates.items.length}
        <section class="section certificates">
          <h2 class="section-title">
            <span>{translations.certificates}</span>
          </h2>
          <ul class="pill-list">
            {#each data.certificates.items as certificate}
              <li class="list-item">
                <div class="item-content">{certificate}</div>
              </li>
            {/each}
          </ul>
        </section>
      {/if}

      {#if data.languages && data.languages.items.length}
        <section class="section languages">
          <h2 class="section-title">
            <span>{translations.languages}</span>
          </h2>
          <ul class="pill-list">
            {#each data.languages.items as language}
              <li class="list-item">
                <div class="item-content">{language}</div>
              </li>
            {/each}
          </ul>
        </section>
      {/if}

      <section class="section links-section">
        <h2 class="section-title">
          <span>{translations.links}</span>
        </h2>
        <ul class="links-grid">
          {#each data.links.items as link}
            <li class="list-item">
              <div class="item-content">
                <span class="item-title">{link.title}</span>
                <span class="meta-dot" aria-hidden="true">·</span>
                <a
                  class="content-link"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer">{displayUrl(link.href)}</a
                >
              </div>
            </li>
          {/each}
        </ul>
      </section>
    </div>

    {#if data.footer}
      <footer class="footer no-print">
        {@html data.footer}
      </footer>
    {/if}
  </main>
</div>
