import { Minus, Plus, X } from 'lucide-react';
import {
  OVZ_FONT_STEPS,
  useAccessibility,
  type OvzFont,
  type OvzImages,
  type OvzLetter,
  type OvzLh,
  type OvzTheme,
} from '../context/AccessibilityContext';
import { useFocusTrap } from '../lib/hooks';

const THEMES: { value: OvzTheme; label: string }[] = [
  { value: 'white', label: 'Белая' },
  { value: 'black', label: 'Чёрная' },
  { value: 'blue', label: 'Синяя' },
];

const IMAGES: { value: OvzImages; label: string }[] = [
  { value: 'color', label: 'Цветные' },
  { value: 'bw', label: 'Ч/б' },
  { value: 'hide', label: 'Скрыть' },
];

const FONTS: { value: OvzFont; label: string }[] = [
  { value: 'sans', label: 'Без засечек' },
  { value: 'serif', label: 'С засечками' },
];

const LETTERS: { value: OvzLetter; label: string }[] = [
  { value: 'normal', label: 'Обычный' },
  { value: 'wide', label: 'Широкий' },
];

const LINE_HEIGHTS: { value: OvzLh; label: string }[] = [
  { value: 'normal', label: 'Обычный' },
  { value: 'large', label: 'Увеличенный' },
];

export function AccessibilityPanel() {
  const { settings, panelOpen, closePanel, disable, reset, update } = useAccessibility();
  const trapRef = useFocusTrap(panelOpen, closePanel);

  if (!panelOpen) return null;

  const scalePercent = Math.round((OVZ_FONT_STEPS[settings.fontIndex] ?? 1) * 100);
  const canDecrease = settings.fontIndex > 0;
  const canIncrease = settings.fontIndex < OVZ_FONT_STEPS.length - 1;

  return (
    <div className="ovz-layer">
      <div className="ovz-backdrop" aria-hidden="true" onClick={closePanel} />
      <div
        className="ovz-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ovz-title"
        ref={trapRef}
        tabIndex={-1}
      >
        <div className="ovz-panel__head">
          <div>
            <p className="eyebrow eyebrow--plain">Настройки отображения</p>
            <h2 id="ovz-title" className="h3">
              Версия для слабовидящих
            </h2>
          </div>
          <button type="button" className="icon-btn icon-btn--bordered" onClick={closePanel} aria-label="Закрыть настройки">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="ovz-panel__body">
          <div className="ovz-group">
            <p className="ovz-group__label" id="ovz-size-label">
              Размер шрифта
            </p>
            <div className="ovz-fontsize" role="group" aria-labelledby="ovz-size-label">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => update({ fontIndex: Math.max(0, settings.fontIndex - 1) })}
                disabled={!canDecrease}
                aria-label="Уменьшить шрифт"
              >
                <Minus size={18} aria-hidden="true" />
                <span>A</span>
              </button>
              <output className="ovz-fontsize__value tabular" aria-live="polite">
                {scalePercent}%
              </output>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => update({ fontIndex: Math.min(OVZ_FONT_STEPS.length - 1, settings.fontIndex + 1) })}
                disabled={!canIncrease}
                aria-label="Увеличить шрифт"
              >
                <Plus size={18} aria-hidden="true" />
                <span>A</span>
              </button>
            </div>
          </div>

          <div className="ovz-group">
            <p className="ovz-group__label" id="ovz-theme-label">
              Цвета сайта
            </p>
            <div className="segmented segmented--wrap" role="group" aria-labelledby="ovz-theme-label">
              {THEMES.map((theme) => (
                <button
                  key={theme.value}
                  type="button"
                  className="segmented__btn"
                  aria-pressed={settings.theme === theme.value}
                  onClick={() => update({ theme: theme.value })}
                >
                  <span className={`ovz-swatch ovz-swatch--${theme.value}`} aria-hidden="true" />
                  {theme.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ovz-group">
            <p className="ovz-group__label" id="ovz-images-label">
              Изображения
            </p>
            <div className="segmented segmented--wrap" role="group" aria-labelledby="ovz-images-label">
              {IMAGES.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className="segmented__btn"
                  aria-pressed={settings.images === item.value}
                  onClick={() => update({ images: item.value })}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ovz-group">
            <p className="ovz-group__label" id="ovz-font-label">
              Шрифт
            </p>
            <div className="segmented segmented--wrap" role="group" aria-labelledby="ovz-font-label">
              {FONTS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`segmented__btn${item.value === 'serif' ? ' font-serif' : ''}`}
                  aria-pressed={settings.font === item.value}
                  onClick={() => update({ font: item.value })}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ovz-group">
            <p className="ovz-group__label" id="ovz-letter-label">
              Межбуквенный интервал
            </p>
            <div className="segmented segmented--wrap" role="group" aria-labelledby="ovz-letter-label">
              {LETTERS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className="segmented__btn"
                  aria-pressed={settings.letter === item.value}
                  onClick={() => update({ letter: item.value })}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ovz-group">
            <p className="ovz-group__label" id="ovz-lh-label">
              Межстрочный интервал
            </p>
            <div className="segmented segmented--wrap" role="group" aria-labelledby="ovz-lh-label">
              {LINE_HEIGHTS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className="segmented__btn"
                  aria-pressed={settings.lh === item.value}
                  onClick={() => update({ lh: item.value })}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="ovz-panel__foot">
          <button type="button" className="btn btn--secondary" onClick={reset}>
            Сбросить настройки
          </button>
          <button type="button" className="btn btn--primary" onClick={disable}>
            Выйти из режима
          </button>
        </div>
      </div>
    </div>
  );
}
