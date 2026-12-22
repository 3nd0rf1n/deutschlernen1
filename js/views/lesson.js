/**
 * DeutschLernen 2.0 — Lesson View
 * Renders and manages the 7-stage lesson flow
 */

class LessonView {
  constructor(params = {}) {
    this.params = params;
    this.lessonId = params.lessonId;
    this.lesson = null;
  }

  async render() {
    this.lesson = CurriculumData.getLesson(this.lessonId);
    if (!this.lesson) {
      return this.getNotFoundHTML();
    }
    
    return `
      <div class="lesson-view-container">
        <div id="lessonContainer"></div>
        <div class="panda-companion-wrapper" id="pandaCompanionWrapper">
          <img class="panda-companion" id="pandaCompanion" src="${AssetRegistry.getMascotUrl('teacher')}" alt="Панда-супутник" width="120" height="120" decoding="async">
          <div class="panda-speech" id="pandaSpeech" hidden></div>
        </div>
      </div>
    `;
  }

  async mount() {
    if (this.lesson) {
      LessonEngine.startLesson(this.lessonId);
    }
  }

  getNotFoundHTML() {
    return `
      <div class="error-boundary">
        <div class="error-boundary-icon">📚</div>
        <h2 class="error-boundary-title">Урок не знайдено</h2>
        <p class="error-boundary-message">Запитаний урок не існує або ще не розроблений.</p>
        <div class="error-boundary-actions">
          ${UIComponents.Button({ variant: 'primary', children: 'До программи', onClick: 'Router.navigate("/curriculum")' })}
          ${UIComponents.Button({ variant: 'outline', children: 'На головну', onClick: 'Router.navigate("/")' })}
        </div>
      </div>
    `;
  }

  destroy() {
    // Cleanup
  }
}

window.LessonView = LessonView;