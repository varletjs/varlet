# ActionSheet

### Intro

An action sheet pops up to give the user the ability to select options.
`ActionSheet` Functional and component use methods are provided, and there is no essential difference between the two effects and parameters.
The function returns a `Promise`, on selection return `action`. Click modal close to return `close`.

## Function Call

### Basic Usage

```html
<script setup>
import { Snackbar, ActionSheet } from '@varlet/ui'

async function createBasic() {
  const action = await ActionSheet({ 
    actions: [
      {
        name: 'Item 01',
        icon: 'account-circle',
      },
      {
        name: 'Item 02',
        icon: 'notebook',
      },
      {
        name: 'Item 03',
        icon: 'wifi',
      },
    ] 
  })
  
  action !== 'close' && Snackbar(`Your selected is:${action.name}`)
}
</script>

<template>
  <var-button type="primary" block @click="createBasic">Basic Use</var-button>
</template>
```

### Modify Title

```html
<script setup>
import { Snackbar, ActionSheet } from '@varlet/ui'

async function handleSelect() {
  const action = await ActionSheet({ 
    actions: [
      {
        name: 'Item 01',
        icon: 'account-circle',
      },
      {
        name: 'Item 02',
        icon: 'notebook',
      },
      {
        name: 'Item 03',
        icon: 'wifi',
      },
    ], 
    title: 'Choose whichever you like'
  })
  
  action !== 'close' && Snackbar(`Your selected is:${action.name}`)
}
</script>

<template>
  <var-button type="primary" block @click="handleSelect">Modify Title</var-button>
</template>
```

### Action Disabled

The option is passed `disabled` to leave the action in the disabled state.

```html
<script setup>
import { Snackbar, ActionSheet } from '@varlet/ui'

async function handleSelect() {
  const action = await ActionSheet({
    actions: [
      {
        name: 'Item 01',
        icon: 'account-circle',
      },
      {
        name: 'Item 02',
        icon: 'notebook',
      },
      {
        name: 'Item 03',
        icon: 'wifi',
        disabled: true,
      },
    ]
  })
  
  action !== 'close' && Snackbar(`Your selected is:${action.name}`)
}
</script>

<template>
  <var-button type="primary" block @click="handleSelect">Action Disabled</var-button>
</template>
```

### Disable Close On Click Action

Passing in `CloseOnClickAction` disallows the action of `ActionSheet` closing automatically when the option is selected. The user can select the action multiple times. Because `Promise` is only resolved once, it is recommended to use `onSelect` to listen for the action of the user.

```html
<script setup>
import { Snackbar, ActionSheet } from '@varlet/ui'

async function handleSelect() {
  await ActionSheet({ 
    actions: [
      {
        name: 'Item 01',
        icon: 'account-circle',
      },
      {
        name: 'Item 02',
        icon: 'notebook',
      },
      {
        name: 'Item 03',
        icon: 'wifi',
      },
    ], 
    closeOnClickAction: false,
    onSelect: action => Snackbar(`Your selected is:${action.name}`), 
  })
}
</script>

<template>
  <var-button type="primary" block @click="handleSelect">Disable Close On Click Action</var-button>
</template>
```

### Custom Action Styles

Options provide parameters to configure the style. See the `Action` data structure for options.

```html
<script setup>
import { Snackbar, ActionSheet } from '@varlet/ui'
import { h } from 'vue'

const svgIcon = h('svg', { viewBox: '0 0 24 24', style: { width: '1em', height: '1em' } }, [
  h('path', {
    fill: 'currentColor',
    d: 'M12 2 2 7l10 5 10-5zm0 7.8L6.45 7 12 4.2 17.55 7zm-8 1.7 8 4 8-4v2.2l-8 4-8-4zm0 4 8 4 8-4v2.2l-8 4-8-4z',
  }),
])

async function handleSelect() {
  const action = await ActionSheet({ 
    actions: [
      {
        name: 'Item 01',
        icon: 'account-circle',
        color: 'var(--color-success)',
      },
      {
        name: 'Item 02',
        icon: svgIcon,
        color: 'var(--color-warning)',
      },
      {
        name: 'Item 03',
        icon: 'wifi',
        color: 'var(--color-info)',
      },
    ]
  })
  
  action !== 'close' && Snackbar(`Your selected is:${action.name}`)
}
</script>

<template>
  <var-button type="primary" block @click="handleSelect">Custom Action Styles</var-button>
</template>
```

## Component Call

### Basic Usage

```html
<script setup>
import { ref } from 'vue'
import { Snackbar } from '@varlet/ui'

const show = ref(false)
const actions = ref([
  {
    name: 'Item 01',
    icon: 'account-circle',
  },
  {
    name: 'Item 02',
    icon: 'notebook',
  },
  {
    name: 'Item 03',
    icon: 'wifi',
  },
])

function handleSelect(action) {
  Snackbar(`Your selected is:${action.name}`)
}
</script>

<template>
  <var-button type="warning" block @click="show = true">Basic Usage</var-button>
  <var-action-sheet 
    :actions="actions"
    v-model:show="show"
    @select="handleSelect"
  />
</template>
```

### Modify Title

```html
<script setup>
import { ref } from 'vue'
import { Snackbar } from '@varlet/ui'

const show = ref(false)
const actions = ref([
  {
    name: 'Item 01',
    icon: 'account-circle',
  },
  {
    name: 'Item 02',
    icon: 'notebook',
  },
  {
    name: 'Item 03',
    icon: 'wifi',
  },
])

function handleSelect(action) {
  Snackbar(`Your selected is:${action.name}`)
}
</script>

<template>
  <var-button type="warning" block @click="show = true">Modify Title</var-button>
  <var-action-sheet 
    title="Choose whichever you like" 
    :actions="actions"
    v-model:show="show"
    @select="handleSelect"
  />
</template>
```

### Action Disabled

```html
<script setup>
import { ref } from 'vue'
import { Snackbar } from '@varlet/ui'

const show = ref(false)
const actions = ref([
  {
    name: 'Item 01',
    icon: 'account-circle',
  },
  {
    name: 'Item 02',
    icon: 'notebook',
  },
  {
    name: 'Item 03',
    icon: 'wifi',
    disabled: true,
  },
])

function handleSelect(action) {
  Snackbar(`Your selected is:${action.name}`)
}
</script>

<template>
  <var-button type="warning" block @click="show = true">Action Disabled</var-button>
  <var-action-sheet 
    :actions="actions"
    v-model:show="show"
    @select="handleSelect"
  />
</template>
```

### Disable Close On Click Action

```html
<script setup>
import { ref } from 'vue'
import { Snackbar } from '@varlet/ui'

const show = ref(false)
const actions = ref([
  {
    name: 'Item 01',
    icon: 'account-circle',
  },
  {
    name: 'Item 02',
    icon: 'notebook',
  },
  {
    name: 'Item 03',
    icon: 'wifi',
  },
])

function handleSelect(action) {
  Snackbar(`Your selected is:${action.name}`)
}
</script>

<template>
  <var-button type="warning" block @click="show = true">Disable close on click action</var-button>
  <var-action-sheet 
    :close-on-click-action="false"
    :actions="actions" 
    v-model:show="show" 
    @select="handleSelect"
  />
</template>
```

### Custom Action Styles

```html
<script setup>
import { h, ref } from 'vue'
import { Snackbar } from '@varlet/ui'

const show = ref(false)
const svgIcon = h('svg', { viewBox: '0 0 24 24', style: { width: '1em', height: '1em' } }, [
  h('path', {
    fill: 'currentColor',
    d: 'M12 2 2 7l10 5 10-5zm0 7.8L6.45 7 12 4.2 17.55 7zm-8 1.7 8 4 8-4v2.2l-8 4-8-4zm0 4 8 4 8-4v2.2l-8 4-8-4z',
  }),
])
const actions = ref([
  {
    name: 'Item 01',
    icon: 'account-circle',
    color: 'var(--color-success)',
  },
  {
    name: 'Item 02',
    icon: svgIcon,
    color: 'var(--color-warning)',
  },
  {
    name: 'Item 03',
    icon: 'wifi',
    color: 'var(--color-info)',
  },
])

function handleSelect(action) {
  Snackbar(`Your selected is:${action.name}`)
}
</script>

<template>
  <var-button type="warning" block @click="show = true">Custom Action Styles</var-button>
  <var-action-sheet 
    :actions="actions" 
    v-model:show="show" 
    @select="handleSelect"
  />
</template>
```

## API

### Props

| Prop                     | Description                                                                                                    | Type                  | Default      |
| ------------------------ | -------------------------------------------------------------------------------------------------------------- | --------------------- | ------------ |
| `v-model:show`           | Whether to display the action sheet                                                                            | _boolean_             | `false`      |
| `actions`                | Action list                                                                                                    | _Actions_             | `[]`         |
| `title`                  | Action sheet title                                                                                             | _string_              | `Select One` |
| `overlay`                | Whether to display the overlay                                                                                 | _boolean_             | `true`       |
| `overlay-class`          | Custom overlay class                                                                                           | _string_              | `-`          |
| `overlay-style`          | Custom overlay style                                                                                           | _object_              | `-`          |
| `lock-scroll`            | Whether to disable scrolling penetration, scrolling the Dialog when disabled will not cause the body to scroll | _boolean_             | `true`       |
| `close-on-click-action`  | Whether to close the actions sheet when clicking action                                                        | _boolean_             | `true`       |
| `close-on-click-overlay` | Whether to click the overlay to close the action sheet                                                         | _boolean_             | `true`       |
| `close-on-key-escape` | Whether to support keyboard ESC to close the action sheet | _boolean_ | `true`  |
| `safe-area`              | Whether to enable bottom safety zone adaptation	                                                              | _boolean_             | `false`  |
| `teleport`               | The location of the action sheet to mount                                                                      | _TeleportProps['to'] \| false_ | `body`          |

### Events

| Event           | Description                                          | Arguments        |
| --------------- | ---------------------------------------------------- | ---------------- |
| `select`        | Triggered when selecting an action sheet                  | `action: Action` |
| `open`          | Triggered when opening an action sheet              | `-`              |
| `opened`        | Triggered when an action sheet open-animation ends  | `-`              |
| `close`         | Triggered when closing an action sheet            | `-`              |
| `closed`        | Triggered when an action sheet close-animation ends | `-`              |
| `click-overlay` | Triggered when clicking on overlay                  | `-`              |
| `key-escape` | Triggered when click keyboard ESC  | `-` |

### Methods

| Method | Description | Arguments | Return |
| --- | --- | --- | --- |
| `ActionSheet` | Show action sheet | _options \| string_ | `-` |
| `ActionSheet.close` | Close action sheet | _-_ | `-` |
| `ActionSheet.setDefaultOptions` | Set default option configuration | _options_ | `-` |
| `ActionSheet.resetDefaultOptions` | Reset default option configuration | _-_ | `-` |

### ActionSheet Options

#### Options passed in for a functional call

| Option                  | Description                                                                                                          | Type                       | Default      |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------- | ------------ |
| `title`               | Action sheet title                                                                                                   | _string_                   | `Select One` |
| `overlay`             | Whether to display the overlay                                                                                       | _boolean_                  | `true`       |
| `overlayClass`        | Custom overlay class                                                                                                 | _string_                   | `-`          |
| `overlayStyle`        | Custom overlay style                                                                                                 | _object_                   | `-`          |
| `lockScroll`          | Whether to disable scrolling penetration, scrolling the action sheet when disabled will not cause the body to scroll | _boolean_                  | `true`       |
| `closeOnClickAction`  | Whether to close the actions sheet when clicking action                                                        | _boolean_             | `true`       |
| `closeOnClickOverlay` | Whether to click the overlay to close the action sheet                                                               | _boolean_                  | `true`       |
| `closeOnKeyEscape` | Whether to support keyboard ESC to close the action sheet | _boolean_ | `true`  |
| `safe-area`              | Whether to enable bottom safety zone adaptation	                                                              | _boolean_             | `false`  |
| `onOpen`              | Action sheet open callback                                                                                           | _() => void_               | `-`          |
| `onOpened`            | Action sheet open-animation ends callback                                                                            | _() => void_               | `-`          |
| `onClose`             | Action sheet close callback                                                                                          | _() => void_               | `-`          |
| `onClosed`            | Action sheet close-animation ends callback                                                                           | _() => void_               | `-`          |
| `onSelect`            | Action sheet click action callback                                                                                   | _(action: Action) => void_ | `-`          |
| `onClickOverlay`      | Click overlay callback                                                                                               | _() => void_               | `-`          |
| `onKeyEscape` | Triggered when click keyboard ESC  | _() => void_  | `-` |

### ActionSheet Action

| Prop        | Description                         | Type      | Default |
| ----------- | ----------------------------------- | --------- | ------- |
| `name`      | Action name                         | _string_  | `-`     |
| `color`     | Action text color                   | _string_  | `-`     |
| `icon`      | Icon, support network image address, VNode, or render function | _string \| VNode \| () => VNode_  | `-`     |
| `iconSize`  | Icon size                           | _string_  | `-`     |
| `namespace` | Icon namespace | _string_ | `-` |
| `className` | Class name                          | _string_  | `-`     |
| `disabled`  | Disable or not option               | _boolean_ | `false` |

### Slots

| Name | Description | SlotProps |
| --------- | ------------------ | --------- |
| `actions` | Action list        | `-`       |
| `title`   | Action sheet title | `-`       |

### Style Variables

Here are the CSS variables used by the component. Styles can be customized using [StyleProvider](https://varletjs.org/llms/en-US/style-provider.md).

| Variable                                    | Default                      |
| ------------------------------------------- | ---------------------------- |
| `--action-sheet-border-radius`              | `2px`                        |
| `--action-sheet-border-top`                 | `none`                       |
| `--action-sheet-background`                 | `#fff`                       |
| `--action-sheet-title-color`                | `#888`                       |
| `--action-sheet-title-padding`              | `10px 16px`                  |
| `--action-sheet-title-font-size`            | `14px`                       |
| `--action-sheet-action-item-height`         | `48px`                       |
| `--action-sheet-action-item-padding`        | `0px 18px`                   |
| `--action-sheet-action-item-color`          | `#333`                       |
| `--action-sheet-action-item-disabled-color` | `var(--color-text-disabled)` |
| `--action-sheet-icon-margin`                | `0 0 20px 0`                 |
| `--action-sheet-icon-size`                  | `24px`                       |
