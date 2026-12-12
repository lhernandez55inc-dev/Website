document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('.readiness .stat-grid');
  if (!grid) return;

  const style = document.createElement('style');
  style.textContent = `.stat-card-interactive{cursor:pointer}.stat-card-interactive .stat-detail{display:none}.stat-card-interactive .stat-more{display:block;margin-top:14px;color:var(--gold2);font-size:.7rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.stat-card-interactive.expanded .stat-detail{display:block}.stat-card-interactive.hovered{border-color:rgba(222,201,152,.7);transform:translateY(-3px)}`;
  document.head.appendChild(style);

  const statistics = [
    ['0', 'live paycheck to paycheck', 'Income is coming in, but nothing is truly being built. A written plan starts by showing where the money goes, automating savings, and protecting the income everything depends on.'],
    ['0', 'couldn’t cover a $1,000 emergency from savings', 'One car repair, medical bill, or missed paycheck can push a household straight into debt. An emergency fund is the foundation under every other strategy.'],
    ['0', 'could handle less than $500 in an emergency', 'Small buffers fail at the worst moments. A right-sized emergency fund plus income protection keeps one bad week from becoming a bad decade.'],
    ['0', 'say credit card debt delays life’s big decisions', 'Debt can delay saving, investing, buying a vehicle, and other major decisions. A clear payoff sequence keeps protection and retirement contributions alive while debt comes down.'],
    ['0', 'carry medical or dental debt today', 'Health events can quickly become a financial crisis. The right coverage mix helps keep a diagnosis from draining what you have built.'],
    ['0', 'fail a basic financial knowledge quiz', 'Most people were never taught the basics. Plain-language education comes before any product is discussed.'],
    ['0', 'have no life insurance protection at all', 'Millions of families have nothing in place if an income earner dies unexpectedly. Coverage should be sized to income, mortgage, and family responsibilities.'],
    ['0', 'are uninsured or underinsured', 'Coverage through work is rarely enough or portable. A quick review can show the gap between what you have and what your family would need.'],
    ['0', 'have no retirement investments at all', 'Retirement should be a number, not a hope. The calculator turns that number into a monthly savings plan.'],
    ['0', 'say money is a significant source of stress', 'Financial pressure affects health, relationships, energy, and sleep. Clarity is the antidote: understand the gaps and choose the next step.']
  ];

  const sourceNote = document.querySelector('.readiness .source-note');
  grid.replaceChildren();
  statistics.forEach(([value, title, detail], index) => {
    const card = document.createElement('article');
    card.className = 'stat-card stat-card-interactive';
    card.tabIndex = 0;
    card.innerHTML = `<strong data-value="${value}">0%</strong><h3>${title}</h3><p class="stat-detail">${detail}</p><span class="stat-more">Details <span aria-hidden="true">+</span></span>`;
    const reveal = () => {
      card.classList.toggle('expanded');
      card.querySelector('.stat-more span').textContent = card.classList.contains('expanded') ? '−' : '+';
    };
    card.addEventListener('click', reveal);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        reveal();
      }
    });
    card.addEventListener('mouseenter', () => {
      card.classList.add('hovered');
      animateNumber(true);
    });
    card.addEventListener('mouseleave', () => card.classList.remove('hovered'));
    card.addEventListener('focus', () => animateNumber(true));
    grid.append(card);

    const number = card.querySelector('strong');
    const target = index === 0 ? 63 : index === 1 ? 53 : index === 2 ? 40 : index === 3 ? 50 : index === 4 ? 40 : index === 5 ? 73 : index === 6 ? 40 : index === 7 ? 40 : index === 8 ? 40 : 50;
    let animationFrame = 0;
    let current = 0;
    const animateNumber = (restart = false) => {
      if (restart) {
        cancelAnimationFrame(animationFrame);
        current = 0;
      }
      const step = Math.max(1, Math.ceil(target / 32));
      current = Math.min(target, current + step);
      number.textContent = `${current}%`;
      if (current < target) animationFrame = requestAnimationFrame(() => animateNumber());
    };
    setTimeout(() => animateNumber(true), 120 + index * 80);
  });

  if (sourceNote && !sourceNote.querySelector('a')) {
    const reference = document.createElement('a');
    reference.href = 'https://www.finra.org/investors/insights/financial-literacy';
    reference.target = '_blank';
    reference.rel = 'noopener';
    reference.textContent = 'View the reference sources.';
    sourceNote.append(' ', reference);
  }
});
