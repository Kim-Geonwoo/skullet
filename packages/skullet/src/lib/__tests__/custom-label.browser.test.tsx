import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { createRawSnippet, mount, unmount } from "svelte";
import { createApp, h } from "vue";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Skeleton as ReactSkeleton } from "../../react";
import { Skeleton as SvelteSkeleton } from "../../svelte/index";
import { Skeleton as VueSkeleton } from "../../vue";

const label = "Loading notices";
let target: HTMLElement;

beforeEach(() => {
  target = document.body.appendChild(document.createElement("div"));
});

afterEach(() => target.remove());

function expectLabel() {
  expect(target.querySelectorAll("[skullet-status]")).toHaveLength(1);
  const status = target.querySelector("[skullet-status]")!;
  expect(status.textContent).toBe(label);
  expect(status.closest("[aria-hidden=true], [inert]")).toBeNull();
  expect(
    status.nextElementSibling?.matches("[skullet-own][aria-hidden=true]"),
  ).toBe(true);
}

describe("a label beside a custom skeleton", () => {
  it("in React", ({ onTestFinished }) => {
    const root = createRoot(target);
    onTestFinished(() => root.unmount());
    flushSync(() =>
      root.render(
        <ReactSkeleton data={null} label={label} skeleton={<span />}>
          {() => <p>Notice</p>}
        </ReactSkeleton>,
      ),
    );
    expectLabel();
  });

  it("in Vue", ({ onTestFinished }) => {
    const app = createApp(() =>
      h(VueSkeleton, { data: null, label }, { skeleton: () => h("span") }),
    );
    app.mount(target);
    onTestFinished(() => app.unmount());
    expectLabel();
  });

  it("in Svelte", ({ onTestFinished }) => {
    const skeleton = createRawSnippet(() => ({
      render: () => "<span></span>",
    }));
    const app = mount(SvelteSkeleton, {
      target,
      props: { data: null, label, skeleton },
    });
    onTestFinished(() => unmount(app));
    expectLabel();
  });
});
