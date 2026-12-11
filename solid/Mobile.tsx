/**
 * Mobile layout pieces: LayoutSwitch (Auto / Desktop / Mobile / Mobile dense), AppBar (`.sw-appbar`) and
 * BottomNav (`.sw-bottom-nav`). Styles are in css/layout.css and css/mobile.css; sizes follow the
 * layout, so the same markup is compact on desktop and HIG-sized on a phone.
 */
import { For, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import type { LayoutPref, SoulWindow } from "soulwindow/runtime";
import { Button, SegmentedSwitch } from "./Button";
import { Icon } from "./Icon";
import { label } from "./labels";
import { useSoulWindow } from "./store";

export interface LayoutSwitchProps {
  /** The app's controller (createSoulWindow). The choice is saved under its storage prefix. */
  sw: SoulWindow;
  id?: string;
  /** Stretch to the container width with equal segments. */
  fill?: boolean;
  /** Icons only (titles stay as tooltips). */
  iconsOnly?: boolean;
  onChange?: (pref: LayoutPref) => void;
}

/**
 * The layout toggle: Auto follows the screen; Desktop, Mobile (Apple HIG sizes) and Mobile dense
 * (the desktop UI made tappable) are saved overrides.
 */
export function LayoutSwitch(props: LayoutSwitchProps) {
  const s = useSoulWindow(props.sw);
  const opt = (value: LayoutPref, icon: string, key: "layoutAuto" | "layoutDesktop" | "layoutMobile" | "layoutMobileDense") => ({
    value,
    id: props.id ? `${props.id}-${value}` : undefined,
    icon: <Icon name={icon} />,
    text: props.iconsOnly ? undefined : label(key),
    title: label(key),
  });
  return (
    <SegmentedSwitch
      id={props.id}
      fill={props.fill}
      aria-label={label("layout")}
      value={s.layoutPref()}
      onChange={(v) => {
        props.sw.setLayout(v);
        props.onChange?.(v);
      }}
      options={[
        opt("auto", "display", "layoutAuto"),
        opt("desktop", "pc-display", "layoutDesktop"),
        opt("mobile", "phone", "layoutMobile"),
        opt("mobile-dense", "grid-3x3-gap", "layoutMobileDense"),
      ]}
    />
  );
}

export interface AppBarProps {
  title?: JSX.Element;
  /** Shows a back button (chevron plus `backText`) in place of `leading`. */
  onBack?: (ev: MouseEvent) => void;
  /** Name of the screen the back button returns to. Default: the "back" label. */
  backText?: JSX.Element;
  /** Buttons before the title (a menu button…), when there is no back button. */
  leading?: JSX.Element;
  /** Buttons at the end of the bar. Keep to two or three icon buttons on a phone. */
  actions?: JSX.Element;
  id?: string;
  class?: string;
}

/** Top bar of a screen: title, optional back button and actions. Pads for the notch. */
export function AppBar(props: AppBarProps) {
  return (
    <header class={`sw-appbar${props.class ? ` ${props.class}` : ""}`} id={props.id}>
      <div class="sw-appbar-leading">
        <Show when={props.onBack} fallback={props.leading}>
          <Button
            class="sw-appbar-back"
            size="sm"
            icon={<Icon name="chevron-left" />}
            text={props.backText ?? label("back")}
            onClick={(ev) => props.onBack?.(ev)}
          />
        </Show>
      </div>
      <h1 class="sw-appbar-title">{props.title}</h1>
      <div class="sw-appbar-actions">{props.actions}</div>
    </header>
  );
}

export interface BottomNavItem<T extends string = string> {
  value: T;
  icon: JSX.Element;
  text: JSX.Element;
  /** Small count on the icon (unread, downloads…). Hidden when undefined, 0 or "". */
  badge?: number | string;
  id?: string;
  disabled?: boolean;
}

export interface BottomNavProps<T extends string = string> {
  items: readonly BottomNavItem<T>[];
  /** The current view; null when none of the items is current. */
  value: T | null;
  onChange?: (value: T) => void;
  "aria-label"?: string;
  id?: string;
  class?: string;
}

/** Tab bar for the top-level views (three to five). Pads for the home indicator. */
export function BottomNav<T extends string = string>(props: BottomNavProps<T>) {
  return (
    <nav class={`sw-bottom-nav${props.class ? ` ${props.class}` : ""}`} id={props.id} aria-label={props["aria-label"]}>
      <For each={props.items}>
        {(item) => (
          <button
            type="button"
            id={item.id}
            class={`sw-bottom-nav-item${props.value === item.value ? " active" : ""}`}
            aria-current={props.value === item.value ? "page" : undefined}
            disabled={item.disabled}
            onClick={() => props.onChange?.(item.value)}
          >
            <span class="sw-bottom-nav-icon">
              {item.icon}
              <Show when={item.badge !== undefined && item.badge !== 0 && item.badge !== ""}>
                <span class="sw-bottom-nav-badge">{item.badge}</span>
              </Show>
            </span>
            <span class="sw-bottom-nav-text">{item.text}</span>
          </button>
        )}
      </For>
    </nav>
  );
}
