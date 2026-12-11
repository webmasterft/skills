---
name: js-design-patterns
description: >-
  Pragmatic design patterns and architecture guidelines for modern Vanilla
  JavaScript and modular frontend code. Covers Functional Core / Imperative
  Shell, Strategy via function maps, Event Delegation / Observer, Adapter /
  Facade, explicit init/destroy lifecycles, coupling metrics (Ca/Ce), and
  connascence reduction. Use when designing, refactoring, or reviewing JS
  modules, UI components, or architecture decisions.
---

# JavaScript Design Patterns & Pragmatic Architecture

Apply design patterns only when they solve a concrete coupling, testability, or change-isolation problem. Prefer plain functions, ES modules, and composition over class hierarchies or speculative abstractions.

## Core Principles

- **KISS & YAGNI first:** Do not introduce a pattern "just in case." Two similar blocks are fine; abstract when a real variation axis or third consumer appears.
- **Composition over inheritance:** Compose small pure functions and explicit dependencies rather than extending base classes.
- **Explicit data flow:** Pass inputs in, return values out. Avoid hidden module-level mutable state and implicit side effects on `import`.
- **Separate pure logic from side effects:** Keep business rules, math, validation, and formatting isolated from DOM reads/writes, network calls, and timers.

---

## Go-To Patterns in Vanilla JS

### 1. Functional Core / Imperative Shell
- **Use when:** A component has non-trivial calculations, formatting, state transitions, or validation rules alongside DOM manipulation.
- **Structure:**
  - `*.rules.js` (Functional Core): pure functions, zero DOM/browser imports (`Ce = 0`, Instability `I = 0.00`), 100% unit-testable in Node without jsdom.
  - `*.js` (Imperative Shell): reads DOM/inputs, calls the core, applies minimal DOM updates, and wires events.
- **Avoid when:** A tiny 20-line toggle has no real logic to isolate.

### 2. Strategy via Function Maps (Replace `switch` / `if-else` Chains)
- **Use when:** Behavior varies by key, variant, or action type (e.g., formatters, validators, product action handlers).
- **Pattern:**
  ```js
  const HANDLERS = {
    email: handleEmailAction,
    external: handleExternalAction,
    modal: handleModalAction,
  }

  function dispatchAction(type, payload) {
    const handler = HANDLERS[type]
    if (!handler) return null
    return handler(payload)
  }
  ```
- **Benefit:** Open for extension without editing a growing `switch` statement; each strategy is small and independently testable.

### 3. Event Delegation & Observer
- **Use when:** Handling events across dynamic/cloned elements (lists, panels, tables, tabs) or notifying independent listeners of state changes.
- **Pattern:** Attach one listener to a stable root container and match targets via `event.target.closest('[data-role="..."]')`.
- **Benefit:** Prevents listener leaks when elements are added/removed dynamically and eliminates per-item binding loops.

### 4. Explicit Component Lifecycle (`init` / `destroy`)
- **Use when:** Any interactive module binds DOM listeners, timers, `MutationObserver`, or `ResizeObserver`.
- **Rules:**
  - Guard against double initialization (e.g., `root.dataset.initialized = 'true'`).
  - Scope all DOM queries to `root` (`root.querySelectorAll(...)`), never unscoped `document.querySelectorAll(...)`.
  - Return a `destroy()` handle that removes every listener, clears timers/observers, and resets the init guard.

### 5. Adapter / Facade for Vendor or Browser APIs
- **Use when:** Integrating third-party libraries (sliders, analytics, validation) or verbose browser APIs.
- **Pattern:** Wrap the dependency behind a minimal local module (`createAnnouncer`, `createCarouselAdapter`) so the rest of the codebase depends on your contract, not the vendor's API.

---

## Architecture Health Checks

### Coupling (`Ca` / `Ce`) & Instability (`I = Ce / (Ca + Ce)`)
- **Core / shared modules** should have low efferent coupling (`Ce = 0` or `1`) so they stay stable (`I -> 0`) and reusable.
- **Eliminate sibling coupling:** If Module A imports a helper from Module B (another feature), extract that helper to a neutral shared module so both depend on the utility, not on each other.

### Reduce Connascence
- **Connascence of Name / Structure:** Never query styling or grid classes (`.col-md-6`, `h2 > span`) from JS. Bind behavior to explicit `data-*` hooks (`data-calc="balance"`, `data-action="remove"`).
- **Connascence of Position:** Prefer options objects (`initWidget({ root, onChange })`) over functions with 4+ positional parameters.
- **Connascence of Timing:** Never rely on arbitrary `setTimeout` guesses for DOM/async readiness; use explicit events, Promises, or deterministic state transitions.

---

## Anti-Patterns to Reject

- **Speculative OOP:** Abstract base classes, `FactoryFactory` wrappers, or `class` hierarchies where a plain function + closure suffices.
- **Global DOM coupling:** Unscoped `document.querySelectorAll` or leaking `window.*` globals.
- **Hidden side effects on import:** Auto-running DOM queries at module top-level instead of exporting an explicit `init*()` function.
- **Leaky abstractions:** Returning vendor instances or raw DOM nodes from business-logic functions.
- **Mixing refactors with behavior changes:** Keep structural pattern refactors (zero behavior change) strictly separate from bug fixes or feature changes.
