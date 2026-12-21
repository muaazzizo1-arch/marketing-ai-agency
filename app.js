'use strict';

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'فتح القائمة' : 'إغلاق القائمة');
    mainNav.classList.toggle('open', !isOpen);
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'فتح القائمة');
      mainNav.classList.remove('open');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const goalInput = document.querySelector('#goal-input');
const charCount = document.querySelector('#char-count');
const plannerForm = document.querySelector('#planner-form');
const planResult = document.querySelector('#plan-result');
const formError = document.querySelector('#form-error');

if (goalInput && charCount) {
  goalInput.addEventListener('input', () => {
    charCount.textContent = `${goalInput.value.length} / 240`;
    if (formError) formError.hidden = true;
  });
}

if (plannerForm && goalInput && planResult) {
  plannerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const goal = goalInput.value.trim();
    if (!goal) {
      if (formError) formError.hidden = false;
      goalInput.focus();
      return;
    }

    planResult.replaceChildren();
    const label = document.createElement('span');
    label.className = 'result-label';
    label.textContent = 'معاينة تجريبية — ليست مولّدة بالذكاء الاصطناعي';
    const title = document.createElement('h3');
    title.textContent = 'موجز العمل المقترح';
    const summary = document.createElement('p');
    summary.textContent = `الهدف: ${goal}`;
    const steps = document.createElement('ol');
    [
      'تحديد الجمهور ومؤشر النجاح المناسب للهدف.',
      'اختيار القنوات والرسائل واختبار الفرضيات.',
      'مراجعة الخطة بشريًا قبل اعتمادها أو إطلاقها.',
      'قياس النتائج وتحديث التوصيات بناءً على البيانات.'
    ].forEach((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      steps.append(item);
    });
    planResult.append(label, title, summary, steps);
    planResult.hidden = false;
  });
}

const contactForm = document.querySelector('#contact-form');
const contactFeedback = document.querySelector('#contact-feedback');
if (contactForm && contactFeedback) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    contactFeedback.textContent = 'هذه واجهة تجريبية فقط: لم تُرسل البيانات أو تُحفظ. يلزم ربط نموذج بخدمة استقبال طلبات قبل الإطلاق.';
    contactFeedback.hidden = false;
  });
}
