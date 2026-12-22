/**
 * DeutschLernen 2.0 — UI Components
 * Reusable iOS-inspired components
 */

const UIComponents = (function () {
  'use strict';

  function escapeHtml(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function createElement(html) {
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    return template.content.firstElementChild;
  }

  // Button Component
  function Button({ variant = 'primary', size = 'md', children, onClick, disabled = false, fullWidth = false, icon, type = 'button', ariaLabel, className = '' }) {
    const baseClasses = 'btn';
    const variantClasses = `btn-${variant}`;
    const sizeClasses = `btn-${size}`;
    const widthClass = fullWidth ? 'btn-block' : '';
    const disabledAttr = disabled ? 'disabled' : '';
    const iconHtml = icon ? `<span class="btn-icon" aria-hidden="true">${escapeHtml(icon)}</span>` : '';
    const label = ariaLabel ? `aria-label="${escapeHtml(ariaLabel)}"` : '';

    return `<button class="${baseClasses} ${variantClasses} ${sizeClasses} ${widthClass} ${className}" ${disabledAttr} ${label} onclick="${onClick || ''}">
      ${iconHtml}<span class="btn-text">${children}</span>
    </button>`;
  }

  // Card Component
  function Card({ title, subtitle, children, footer, className = '', padding = 'md', hover = false }) {
    const paddingClass = `card-p-${padding}`;
    const hoverClass = hover ? 'card-hover' : '';
    const titleHtml = title ? `<h3 class="card-title">${escapeHtml(title)}</h3>` : '';
    const subtitleHtml = subtitle ? `<p class="card-subtitle">${escapeHtml(subtitle)}</p>` : '';
    const footerHtml = footer ? `<div class="card-footer">${footer}</div>` : '';

    return `<div class="card ${paddingClass} ${hoverClass} ${className}">
      ${titleHtml || subtitleHtml ? `<div class="card-header">${titleHtml}${subtitleHtml}</div>` : ''}
      <div class="card-body">${children}</div>
      ${footerHtml}
    </div>`;
  }

  // Progress Bar Component
  function ProgressBar({ value, max = 100, size = 'md', showLabel = true, label, color = 'primary', striped = false, animated = false }) {
    const percent = Math.min(100, Math.max(0, (value / max) * 100));
    const sizeClass = `progress-${size}`;
    const colorClass = `progress-${color}`;
    const stripedClass = striped ? 'progress-striped' : '';
    const animatedClass = animated ? 'progress-animated' : '';
    const labelHtml = showLabel ? `<span class="progress-label">${label ?? `${Math.round(percent)}%`}</span>` : '';

    return `<div class="progress ${sizeClass}" role="progressbar" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${max}">
      <div class="progress-track ${colorClass} ${stripedClass} ${animatedClass}" style="width: ${percent}%"></div>
      ${labelHtml}
    </div>`;
  }

  // Badge Component
  function Badge({ children, variant = 'default', size = 'md', dot = false, className = '' }) {
    const variantClass = `badge-${variant}`;
    const sizeClass = `badge-${size}`;
    const dotHtml = dot ? '<span class="badge-dot" aria-hidden="true"></span>' : '';

    return `<span class="badge ${variantClass} ${sizeClass} ${className}">${dotHtml}${escapeHtml(children)}</span>`;
  }

  // Avatar Component
  function Avatar({ src, alt, size = 'md', shape = 'circle', status, className = '' }) {
    const sizeClass = `avatar-${size}`;
    const shapeClass = `avatar-${shape}`;
    const statusHtml = status ? `<span class="avatar-status avatar-status-${status}" aria-label="${status}"></span>` : '';
    const imgHtml = src ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt || '')}" loading="lazy" decoding="async">` : '<span class="avatar-placeholder">👤</span>';

    return `<div class="avatar ${sizeClass} ${shapeClass} ${className}" role="img" aria-label="${escapeHtml(alt || 'Avatar')}">
      ${imgHtml}
      ${statusHtml}
    </div>`;
  }

  // Input Component
  function Input({ type = 'text', label, placeholder, value = '', name, id, required = false, disabled = false, error, helperText, icon, className = '' }) {
    const inputId = id || `input-${name || Math.random().toString(36).slice(2)}`;
    const labelHtml = label ? `<label for="${inputId}" class="input-label">${escapeHtml(label)}${required ? ' <span class="required" aria-hidden="true">*</span>' : ''}</label>` : '';
    const iconHtml = icon ? `<span class="input-icon" aria-hidden="true">${escapeHtml(icon)}</span>` : '';
    const errorHtml = error ? `<p class="input-error" role="alert">${escapeHtml(error)}</p>` : '';
    const helperHtml = helperText ? `<p class="input-helper">${escapeHtml(helperText)}</p>` : '';

    return `<div class="input-wrapper ${className} ${error ? 'has-error' : ''}">
      ${labelHtml}
      <div class="input-group">
        ${iconHtml}
        <input type="${type}" id="${inputId}" name="${name || ''}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder || '')}" ${required ? 'required' : ''} ${disabled ? 'disabled' : ''} class="input-field" autocomplete="off">
      </div>
      ${errorHtml}
      ${helperHtml}
    </div>`;
  }

  // Select Component
  function Select({ label, options, value = '', name, id, required = false, disabled = false, placeholder, error, className = '' }) {
    const selectId = id || `select-${name || Math.random().toString(36).slice(2)}`;
    const labelHtml = label ? `<label for="${selectId}" class="input-label">${escapeHtml(label)}${required ? ' <span class="required" aria-hidden="true">*</span>' : ''}</label>` : '';
    const optionsHtml = options.map(opt => `<option value="${escapeHtml(opt.value)}" ${opt.value === value ? 'selected' : ''}>${escapeHtml(opt.label)}</option>`).join('');
    const placeholderHtml = placeholder ? `<option value="" disabled ${!value ? 'selected' : ''}>${escapeHtml(placeholder)}</option>` : '';
    const errorHtml = error ? `<p class="input-error" role="alert">${escapeHtml(error)}</p>` : '';

    return `<div class="input-wrapper ${className} ${error ? 'has-error' : ''}">
      ${labelHtml}
      <select id="${selectId}" name="${name || ''}" ${required ? 'required' : ''} ${disabled ? 'disabled' : ''} class="input-field input-select">
        ${placeholderHtml}
        ${optionsHtml}
      </select>
      ${errorHtml}
    </div>`;
  }

  // Modal Component
  function Modal({ isOpen, title, children, onClose, size = 'md', closeOnOverlay = true, className = '' }) {
    if (!isOpen) return '';
    const sizeClass = `modal-${size}`;
    const overlayClass = closeOnOverlay ? 'modal-overlay-close' : '';

    return `<div class="modal-overlay ${overlayClass}" role="dialog" aria-modal="true" aria-labelledby="modal-title" onclick="${closeOnOverlay ? onClose : ''}">
      <div class="modal ${sizeClass} ${className}" onclick="event.stopPropagation()">
        <div class="modal-header">
          <h2 id="modal-title" class="modal-title">${escapeHtml(title)}</h2>
          <button class="modal-close" onclick="${onClose}" aria-label="Закрити">×</button>
        </div>
        <div class="modal-body">${children}</div>
      </div>
    </div>`;
  }

  // Toast/Notification Component
  function Toast({ message, type = 'info', duration = 4000, action, onClose, id }) {
    const toastId = id || `toast-${Date.now()}`;
    const actionHtml = action ? `<button class="toast-action" onclick="${action.onClick}">${escapeHtml(action.label)}</button>` : '';

    return `<div class="toast toast-${type}" id="${toastId}" role="alert" aria-live="polite">
      <div class="toast-icon" aria-hidden="true">${getToastIcon(type)}</div>
      <div class="toast-content">
        <p class="toast-message">${escapeHtml(message)}</p>
      </div>
      ${actionHtml}
      <button class="toast-close" onclick="UIComponents.dismissToast('${toastId}')" aria-label="Закрити">×</button>
    </div>`;
  }

  function getToastIcon(type) {
    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    return icons[type] || icons.info;
  }

  let toastContainer = null;
  function showToast(toastOptions) {
    if (!toastContainer) {
      toastContainer = document.getElementById('toastRegion') || createToastContainer();
    }
    const toastEl = createElement(Toast(toastOptions));
    toastContainer.appendChild(toastEl);
    requestAnimationFrame(() => toastEl.classList.add('toast-show'));
    if (toastOptions.duration > 0) {
      setTimeout(() => dismissToast(toastOptions.id || toastEl.id), toastOptions.duration);
    }
    return toastEl.id;
  }

  function dismissToast(id) {
    const toast = document.getElementById(id);
    if (toast) {
      toast.classList.remove('toast-show');
      toast.classList.add('toast-hide');
      setTimeout(() => toast.remove(), 300);
    }
  }

  function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toastRegion';
    container.className = 'toast-container';
    container.setAttribute('role', 'region');
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
    return container;
  }

  // List Item Component
  function ListItem({ title, subtitle, leading, trailing, onClick, className = '' }) {
    const leadingHtml = leading ? `<div class="list-item-leading">${leading}</div>` : '';
    const trailingHtml = trailing ? `<div class="list-item-trailing">${trailing}</div>` : '';
    const clickHandler = onClick ? `onclick="${onClick}"` : '';
    const subtitleHtml = subtitle ? `<p class="list-item-subtitle">${escapeHtml(subtitle)}</p>` : '';

    return `<div class="list-item ${className}" ${clickHandler} role="button" tabindex="0">
      ${leadingHtml}
      <div class="list-item-content">
        <p class="list-item-title">${escapeHtml(title)}</p>
        ${subtitleHtml}
      </div>
      ${trailingHtml}
    </div>`;
  }

  // Grid Component
  function Grid({ columns = 'auto', gap = 'md', children, className = '' }) {
    const columnsStyle = columns === 'auto' ? 'repeat(auto-fill, minmax(280px, 1fr))' : `repeat(${columns}, 1fr)`;
    const gapClass = `gap-${gap}`;

    return `<div class="grid ${gapClass} ${className}" style="grid-template-columns: ${columnsStyle};">${children}</div>`;
  }

  // Accordion Component
  function Accordion({ items, allowMultiple = false, className = '' }) {
    const itemsHtml = items.map((item, index) => `
      <div class="accordion-item">
        <button class="accordion-header" onclick="UIComponents.toggleAccordion(this)" aria-expanded="false" data-index="${index}">
          <span class="accordion-title">${escapeHtml(item.title)}</span>
          <span class="accordion-icon" aria-hidden="true">▼</span>
        </button>
        <div class="accordion-content" hidden>
          ${item.content}
        </div>
      </div>
    `).join('');

    return `<div class="accordion ${className}" data-multiple="${allowMultiple}">${itemsHtml}</div>`;
  }

  function toggleAccordion(button) {
    const item = button.closest('.accordion-item');
    const content = item.querySelector('.accordion-content');
    const isOpen = !content.hidden;
    const accordion = item.closest('.accordion');

    if (!allowMultiple && accordion) {
      accordion.querySelectorAll('.accordion-content').forEach(c => {
        if (c !== content) {
          c.hidden = true;
          c.previousElementSibling.setAttribute('aria-expanded', 'false');
        }
      });
    }

    content.hidden = isOpen;
    button.setAttribute('aria-expanded', String(!isOpen));
  }

  // Tab Component
  function Tabs({ tabs, activeIndex = 0, onChange, className = '' }) {
    const tabButtons = tabs.map((tab, index) => `
      <button class="tab-btn ${index === activeIndex ? 'active' : ''}" onclick="UIComponents.switchTab(this, ${index})" role="tab" aria-selected="${index === activeIndex}" data-index="${index}">
        ${escapeHtml(tab.label)}
      </button>
    `).join('');

    const tabPanels = tabs.map((tab, index) => `
      <div class="tab-panel ${index === activeIndex ? 'active' : ''}" role="tabpanel" aria-hidden="${index !== activeIndex}" data-index="${index}">
        ${tab.content}
      </div>
    `).join('');

    return `<div class="tabs ${className}" data-onchange="${onChange || ''}">
      <div class="tab-list" role="tablist">${tabButtons}</div>
      <div class="tab-panels">${tabPanels}</div>
    </div>`;
  }

  function switchTab(button, index) {
    const tabs = button.closest('.tabs');
    tabs.querySelectorAll('.tab-btn').forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
      btn.setAttribute('aria-selected', String(i === index));
    });
    tabs.querySelectorAll('.tab-panel').forEach((panel, i) => {
      panel.classList.toggle('active', i === index);
      panel.setAttribute('aria-hidden', String(i !== index));
    });
    const onChange = tabs.dataset.onchange;
    if (onChange) eval(onChange)(index);
  }

  // Skeleton Loader
  function Skeleton({ variant = 'text', lines = 3, className = '' }) {
    const variants = {
      text: () => Array(lines).fill(0).map((_, i) => `<div class="skeleton-line" style="width: ${i === lines - 1 ? '60%' : '100%'}"></div>`).join(''),
      card: () => `<div class="skeleton-avatar"></div><div class="skeleton-lines">${Array(3).fill(0).map(() => '<div class="skeleton-line"></div>').join('')}</div>`,
      avatar: () => '<div class="skeleton-avatar"></div>',
      button: () => '<div class="skeleton-button"></div>'
    };

    return `<div class="skeleton skeleton-${variant} ${className}">${variants[variant]()}</div>`;
  }

  // Empty State
  function EmptyState({ icon, title, description, action, className = '' }) {
    const iconHtml = icon ? `<div class="empty-icon" aria-hidden="true">${escapeHtml(icon)}</div>` : '';
    const actionHtml = action ? Button({ ...action, variant: 'primary' }) : '';

    return `<div class="empty-state ${className}">
      ${iconHtml}
      <h3 class="empty-title">${escapeHtml(title)}</h3>
      <p class="empty-description">${escapeHtml(description)}</p>
      ${actionHtml}
    </div>`;
  }

  return {
    escapeHtml,
    createElement,
    Button,
    Card,
    ProgressBar,
    Badge,
    Avatar,
    Input,
    Select,
    Modal,
    Toast,
    showToast,
    dismissToast,
    ListItem,
    Grid,
    Accordion,
    toggleAccordion,
    Tabs,
    switchTab,
    Skeleton,
    EmptyState
  };
})();

window.UIComponents = UIComponents;