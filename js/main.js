/* Renders the page from data.json, then starts the animations.
   To change any text, link or project, edit data.json — not this file. */

(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* project card artwork, picked by "icon" in data.json; C = the card colour */
  var ICONS = {
    bars:
      '<rect x="14" y="50" width="30" height="26" rx="4" stroke="C" stroke-width="2.5"/>' +
      '<rect x="52" y="34" width="30" height="42" rx="4" stroke="C" stroke-width="2.5"/>' +
      '<rect x="90" y="18" width="18" height="58" rx="4" stroke="C" stroke-width="2.5"/>' +
      '<path d="M20 44 L20 30 L44 30" stroke="C" stroke-width="2.5" stroke-linecap="round" fill="none"/>' +
      '<circle cx="44" cy="30" r="3" fill="C"/>',
    network:
      '<circle cx="26" cy="30" r="6" stroke="C" stroke-width="2.5"/>' +
      '<circle cx="60" cy="18" r="6" stroke="C" stroke-width="2.5"/>' +
      '<circle cx="94" cy="34" r="6" stroke="C" stroke-width="2.5"/>' +
      '<circle cx="40" cy="64" r="6" stroke="C" stroke-width="2.5"/>' +
      '<circle cx="80" cy="68" r="6" stroke="C" stroke-width="2.5"/>' +
      '<path d="M31 34 L55 21 M65 21 L89 32 M46 62 L74 66 M32 36 L38 58 M62 24 L44 60 M88 39 L82 63" stroke="C" stroke-width="1.6" opacity=".6"/>',
    document:
      '<rect x="34" y="14" width="52" height="62" rx="5" stroke="C" stroke-width="2.5"/>' +
      '<path d="M44 30 L76 30 M44 42 L76 42 M44 54 L66 54" stroke="C" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M76 62 L86 72 L96 58" stroke="C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    database:
      '<ellipse cx="60" cy="24" rx="30" ry="10" stroke="C" stroke-width="2.5"/>' +
      '<path d="M30 24 L30 62 C30 68, 90 68, 90 62 L90 24" stroke="C" stroke-width="2.5"/>' +
      '<path d="M30 43 C30 49, 90 49, 90 43" stroke="C" stroke-width="2.5"/>' +
      '<circle cx="88" cy="60" r="12" stroke="C" stroke-width="2.5"/>' +
      '<path d="M96 68 L104 76" stroke="C" stroke-width="2.5" stroke-linecap="round"/>',
    gauge:
      '<circle cx="60" cy="42" r="26" stroke="C" stroke-width="2.5"/>' +
      '<path d="M60 42 L60 20 A22 22 0 0 1 78 52 Z" fill="C" opacity=".35"/>' +
      '<path d="M60 42 L60 20" stroke="C" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="60" cy="42" r="3" fill="C"/>',
    'cloud-rain':
      '<path d="M36 50 C22 50, 22 30, 36 30 C38 16, 62 12, 68 26 C84 22, 96 36, 86 50 Z" stroke="C" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M42 60 L38 72 M60 60 L56 72 M78 60 L74 72" stroke="C" stroke-width="2.5" stroke-linecap="round"/>',
    'brain-circuit':
      '<path d="M58 18 C44 14, 30 22, 32 34 C22 38, 22 54, 32 58 C32 70, 48 76, 58 70 Z" stroke="C" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M58 18 L58 70" stroke="C" stroke-width="2.5"/>' +
      '<path d="M58 30 L78 30 L84 22 M58 44 L92 44 M58 58 L78 58 L84 66" stroke="C" stroke-width="2" stroke-linecap="round" fill="none"/>' +
      '<circle cx="86" cy="20" r="3.5" fill="C"/><circle cx="95" cy="44" r="3.5" fill="C"/><circle cx="86" cy="68" r="3.5" fill="C"/>',
    smartphone:
      '<rect x="42" y="10" width="36" height="70" rx="7" stroke="C" stroke-width="2.5"/>' +
      '<path d="M54 18 L66 18" stroke="C" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="60" cy="70" r="3" fill="C"/>' +
      '<path d="M50 36 L70 36 M50 46 L70 46 M50 56 L62 56" stroke="C" stroke-width="2" stroke-linecap="round" opacity=".6"/>',
    'badge-check':
      '<path d="M60 12 L68 20 L80 18 L82 30 L92 38 L86 48 L90 60 L78 64 L72 74 L60 70 L48 74 L42 64 L30 60 L34 48 L28 38 L38 30 L40 18 L52 20 Z" stroke="C" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M48 44 L57 53 L74 36" stroke="C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    'chart-no-axes-combined':
      '<path d="M24 76 L24 54 M44 76 L44 40 M64 76 L64 50 M84 76 L84 30" stroke="C" stroke-width="7" stroke-linecap="round" opacity=".35"/>' +
      '<path d="M18 50 L42 30 L62 42 L98 14" stroke="C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
      '<circle cx="42" cy="30" r="3.5" fill="C"/><circle cx="62" cy="42" r="3.5" fill="C"/><circle cx="98" cy="14" r="3.5" fill="C"/>',
    'file-spreadsheet':
      '<path d="M34 12 L72 12 L88 28 L88 78 L34 78 Z" stroke="C" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M72 12 L72 28 L88 28" stroke="C" stroke-width="2.5" stroke-linejoin="round" fill="none"/>' +
      '<rect x="44" y="38" width="34" height="30" stroke="C" stroke-width="2"/>' +
      '<path d="M44 48 L78 48 M44 58 L78 58 M58 38 L58 68" stroke="C" stroke-width="2"/>'
  };

  function $(id){ return document.getElementById(id); }
  function esc(str){
    return String(str == null ? '' : str).replace(/[&<>"']/g, function(c){
      return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
    });
  }
  function setMeta(selector, value){
    var el = document.querySelector(selector);
    if(el && value){ el.setAttribute('content', value); }
  }

  /* ---------- render ---------- */
  function render(d){
    var site = d.site || {};
    if(site.title){ document.title = site.title; }
    setMeta('meta[name="description"]', site.description);
    setMeta('meta[property="og:title"]', site.ogTitle || site.title);
    setMeta('meta[property="og:description"]', site.ogDescription || site.description);

    var mark = $('nav-mark');
    /* wordmark: first letter + rest (hidden on small phones) + coloured dot */
    var logo = String(d.logo || d.shortName || '').replace(/\.$/, '');
    mark.innerHTML = esc(logo.charAt(0)) +
      '<span class="nav-mark-rest">' + esc(logo.slice(1)) + '</span>' +
      '<span class="nav-mark-dot">.</span>';
    mark.setAttribute('aria-label', d.name + ', back to top');

    var hero = d.hero || {};
    $('hero-name').textContent = d.name;
    $('hero-role').innerHTML = hero.role || '';
    $('hero-cta').innerHTML =
      '<a class="btn btn-primary" href="' + esc(hero.primaryButton.href) + '">' + esc(hero.primaryButton.label) + '</a>' +
      '<a class="btn btn-ghost" href="' + esc(hero.secondaryButton.href) + '">' + esc(hero.secondaryButton.label) + '</a>';
    if(hero.badge){
      $('hero-badge-text').textContent = hero.badge;
      $('hero-badge').hidden = false;
    }
    $('hero-stack').innerHTML = (hero.stack || []).map(function(t){ return '<li>' + esc(t) + '</li>'; }).join('');

    /* projects */
    $('projects-heading').textContent = d.projectsHeading;
    $('filters').innerHTML =
      '<button type="button" class="filter-btn active" aria-pressed="true" data-filter="all">All</button>' +
      (d.categories || []).map(function(c){
        return '<button type="button" class="filter-btn" aria-pressed="false" data-filter="' + esc(c.id) + '">' + esc(c.label) + '</button>';
      }).join('');
    $('gallery').innerHTML = (d.projects || []).map(function(p){
      var color = p.color === 'dusk' ? 'dusk' : 'sage';
      var art = (ICONS[p.icon] || ICONS.bars).replace(/"C"/g, '"var(--' + color + ')"');
      var title = p.link
        ? '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(p.title) + '</a>'
        : esc(p.title);
      var meta = [p.built, p.year].filter(Boolean).join(', ');
      return '' +
        '<div class="card reveal" data-cat="' + esc(p.category) + '">' +
          (p.image
            ? '<div class="card-art has-image">' +
                '<img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt || 'Screenshot of ' + p.title) + '" loading="lazy">' +
              '</div>'
            : '<div class="card-art" aria-hidden="true" style="background:var(--' + color + '-dim);">' +
                '<svg width="120" height="90" viewBox="0 0 120 90" fill="none">' + art + '</svg>' +
              '</div>') +
          '<div class="card-body">' +
            '<h3 class="card-title">' + title + '</h3>' +
            (meta ? '<div class="card-meta">(' + esc(meta) + ')</div>' : '') +
            (p.problem
              ? '<div class="card-desc"><p><strong>Problem:</strong> ' + esc(p.problem) + '</p>' +
                '<p><strong>Solution:</strong> ' + esc(p.solution) + '</p></div>'
              : '<div class="card-desc">' + esc(p.description) + '</div>') +
            '<div class="card-tags">' + (p.tags || []).map(function(t){ return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
            (p.links && p.links.length
              ? '<div class="card-links">' + p.links.map(function(l){
                  return '<a href="' + esc(l.href) + '" target="_blank" rel="noopener">' + esc(l.label) + ' →</a>';
                }).join('') + '</div>'
              : '') +
          '</div>' +
        '</div>';
    }).join('');

    /* experience: the cards inside a job's "Business Solution" tab */
    function renderProblems(j){
      var probs = (j.problems || []).filter(function(p){ return p && (p.title || p.problem); });
      if(!probs.length){ return ''; }
      function row(label, text, cls){
        return text ? '<div class="prob-row ' + cls + '"><dt class="mono">' + label + '</dt><dd>' + esc(text) + '</dd></div>' : '';
      }
      return '' +
        '<div class="job-problems">' +
          probs.map(function(p){
            return '' +
              '<details class="problem-card">' +
                '<summary class="problem-title">' + esc(p.title || p.problem) + '</summary>' +
                '<dl>' +
                  row('Problem', p.problem, 'is-problem') +
                  row('Business solution', p.solution, 'is-solution') +
                  row('Dashboard', p.dashboard, 'is-dashboard') +
                  row('Impact', p.impact, 'is-impact') +
                '</dl>' +
              '</details>';
          }).join('') +
        '</div>';
    }

    /* a job with problems gets two tabs: Overview and Business Solution */
    function jobContent(j, i){
      var overview =
        (j.summary ? '<p class="job-summary">' + esc(j.summary) + '</p>' : '') +
        ((j.points || []).length
          ? '<ul class="job-points">' + j.points.map(function(pt){ return '<li>' + esc(pt) + '</li>'; }).join('') + '</ul>'
          : '') +
        ((j.tags || []).length
          ? '<div class="card-tags">' + j.tags.map(function(t){ return '<span>' + esc(t) + '</span>'; }).join('') + '</div>'
          : '');
      var problems = renderProblems(j);
      if(!problems){ return overview; }
      function tab(key, label, on){
        return '<button type="button" role="tab" class="filter-btn job-tab' + (on ? ' active' : '') + '" id="job' + i + '-tab-' + key + '"' +
          ' aria-controls="job' + i + '-' + key + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '">' + esc(label) + '</button>';
      }
      function panel(key, html, on){
        return '<div role="tabpanel" id="job' + i + '-' + key + '" aria-labelledby="job' + i + '-tab-' + key + '"' + (on ? '' : ' hidden') + '>' + html + '</div>';
      }
      return '' +
        '<div class="job-tabs" role="tablist" aria-label="' + esc(j.role) + '">' +
          tab('overview', 'Overview', true) +
          tab('solutions', j.problemsHeading || 'Business Solution', false) +
        '</div>' +
        panel('overview', overview, true) +
        panel('solutions', problems, false);
    }

    /* experience */
    var exp = d.experience || {};
    var jobs = exp.items || [];
    $('experience').hidden = !jobs.length;
    $('experience-heading').textContent = exp.heading || 'Experience';
    $('experience-list').innerHTML = jobs.map(function(j, i){
      var dates = [j.start, j.end].filter(Boolean).join(' — ');
      var where = [j.company, j.location].filter(Boolean).map(esc).join(' · ');
      if(j.companyLink && j.company){
        where = where.replace(esc(j.company),
          '<a href="' + esc(j.companyLink) + '" target="_blank" rel="noopener">' + esc(j.company) + '</a>');
      }
      return '' +
        '<li class="job reveal">' +
          '<div class="job-dates mono">' + esc(dates) + '</div>' +
          '<div class="job-body">' +
            '<h3 class="job-role">' + esc(j.role) + '</h3>' +
            (where ? '<div class="job-where">' + where + '</div>' : '') +
            jobContent(j, i) +
          '</div>' +
        '</li>';
    }).join('');

    /* about + contact */
    var about = d.about || {};
    $('about-heading').textContent = about.heading;
    var img = $('about-img');
    img.src = about.photo;
    img.alt = about.photoAlt || d.name;
    $('about-paragraphs').innerHTML = (about.paragraphs || []).map(function(p){ return '<p>' + p + '</p>'; }).join('');
    var contact = d.contact || {};
    $('contact-heading').textContent = contact.heading;
    $('contact-links').innerHTML = (contact.links || []).map(function(l){
      var external = /^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : '';
      return '<a class="link-row" href="' + esc(l.href) + '"' + external + '>' + esc(l.label) + ' <span class="arrow">→</span></a>';
    }).join('');

    /* certifications & achievements */
    var certs = d.certifications || {};
    var certItems = certs.items || [];
    $('certifications').hidden = !certItems.length;
    $('certifications-heading').textContent = certs.heading || 'Certifications & Achievements';
    $('certifications-list').innerHTML = certItems.map(function(c){
      var kind = c.type === 'achievement' ? 'achievement' : 'certification';
      var meta = [c.issuer, c.date].filter(Boolean).map(esc).join(' · ');
      return '' +
        '<article class="cert reveal cert-' + kind + '">' +
          '<span class="cert-kind mono">' + (kind === 'achievement' ? 'Achievement' : 'Certification') + '</span>' +
          '<h3 class="cert-title">' + esc(c.title) + '</h3>' +
          (meta ? '<div class="cert-meta mono">' + meta + '</div>' : '') +
          (c.description ? '<p class="cert-desc">' + esc(c.description) + '</p>' : '') +
          (c.link ? '<a class="cert-link" href="' + esc(c.link) + '" target="_blank" rel="noopener">' + esc(c.linkLabel || 'View credential') + ' →</a>' : '') +
        '</article>';
    }).join('');

    /* skills */
    var skills = d.skills || {};
    var groups = skills.groups || [];
    $('skills').hidden = !groups.length;
    $('skills-heading').textContent = skills.heading || 'Skills';
    $('skills-list').innerHTML = groups.map(function(g){
      return '' +
        '<div class="skill-group reveal">' +
          '<h3 class="skill-title">' + esc(g.title) + '</h3>' +
          '<div class="card-tags">' + (g.items || []).map(function(t){ return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
        '</div>';
    }).join('');

    $('footer').textContent = d.footer;
  }

  /* ---------- behaviour ---------- */
  function typeOnce(el, text){
    if(reduced){ el.textContent = text; return; }
    var i = 0;
    var cursor = document.createElement('span');
    cursor.className = 'cursor';
    function step(){
      i++;
      el.textContent = text.slice(0, i);
      el.appendChild(cursor);
      if(i < text.length){ setTimeout(step, 55 + Math.random()*40); }
      else { setTimeout(function(){ cursor.remove(); }, 900); }
    }
    setTimeout(step, 250);
  }

  function typeCycle(el, lines){
    if(!lines.length){ return; }
    if(reduced){ el.textContent = lines[0]; return; }
    var li = 0, ci = 0, deleting = false;
    var cursor = document.createElement('span');
    cursor.className = 'cursor';
    function tick(){
      var current = lines[li];
      ci += deleting ? -1 : 1;
      el.textContent = current.slice(0, ci);
      el.appendChild(cursor);
      if(!deleting && ci === current.length){ deleting = true; setTimeout(tick, 1800); return; }
      if(deleting && ci === 0){ deleting = false; li = (li+1) % lines.length; setTimeout(tick, 400); return; }
      setTimeout(tick, deleting ? 16 : 32 + Math.random()*30);
    }
    tick();
  }

  function initScrollTrace(){
    var fill = $('trace-fill');
    function update(){
      var h = document.documentElement;
      var scrolled = h.scrollTop || document.body.scrollTop;
      var height = (h.scrollHeight - h.clientHeight) || 1;
      fill.style.width = Math.min(100, Math.max(0, (scrolled/height)*100)) + '%';
    }
    document.addEventListener('scroll', update, { passive:true });
    update();
  }

  function initReveal(){
    var els = document.querySelectorAll('.reveal');
    if(!('IntersectionObserver' in window)){
      els.forEach(function(el){ el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function(entries){
      var cardCount = 0; // stagger only the cards that appear together
      entries.forEach(function(entry){
        if(!entry.isIntersecting){ return; }
        var el = entry.target;
        var delay = el.classList.contains('card')
          ? cardCount++ * 80
          : 0;
        setTimeout(function(){ el.classList.add('in'); }, reduced ? 0 : delay);
        io.unobserve(el);
      });
    }, { threshold:0.12, rootMargin:'0px 0px -40px 0px' });
    els.forEach(function(el){ io.observe(el); });
  }

  function initFilters(){
    var buttons = document.querySelectorAll('#filters .filter-btn');
    var cards = document.querySelectorAll('.card');
    buttons.forEach(function(btn){
      btn.addEventListener('click', function(){
        buttons.forEach(function(b){
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        cards.forEach(function(card){
          if(f === 'all' || card.getAttribute('data-cat') === f){
            card.classList.remove('hide');
            card.classList.add('in');
            shown++;
          } else {
            card.classList.add('hide');
          }
        });
        $('filter-status').textContent = 'Showing ' + shown + ' project' + (shown === 1 ? '' : 's');
      });
    });
  }

  function initJobTabs(){
    document.querySelectorAll('.job-tabs').forEach(function(list){
      var tabs = Array.prototype.slice.call(list.querySelectorAll('.job-tab'));
      function select(tab){
        tabs.forEach(function(t){
          var on = t === tab;
          t.classList.toggle('active', on);
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          $(t.getAttribute('aria-controls')).hidden = !on;
        });
      }
      tabs.forEach(function(t, n){
        t.addEventListener('click', function(){ select(t); });
        t.addEventListener('keydown', function(e){
          var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if(!step){ return; }
          e.preventDefault();
          var next = tabs[(n + step + tabs.length) % tabs.length];
          select(next);
          next.focus();
        });
      });
    });
  }

  initScrollTrace();

  fetch('data.json', { cache:'no-cache' })
    .then(function(res){
      if(!res.ok){ throw new Error('HTTP ' + res.status); }
      return res.json();
    })
    .then(function(data){
      render(data);
      typeOnce($('handwrite'), (data.hero && data.hero.greeting) || '');
      initFilters();
      initJobTabs();
      initReveal();
    })
    .catch(function(err){
      console.error('Could not load data.json:', err);
      $('hero-role').innerHTML =
        'Could not load <code>data.json</code>. Browsers block this when the page is opened ' +
        'straight from disk — run it through a local server (e.g. <code>python -m http.server</code>) instead.';
    });
})();
