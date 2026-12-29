# 按钮

### 介绍

按钮组件，用于触发操作。

### Elevated 按钮

```html
<template>
  <var-space :size="[10, 10]">
    <var-button>默认按钮</var-button>
    <var-button type="primary">主要按钮</var-button>
    <var-button type="info">信息按钮</var-button>
    <var-button type="success">成功按钮</var-button>
    <var-button type="warning">警告按钮</var-button>
    <var-button type="danger">危险按钮</var-button>
  </var-space>
</template>
```

### Filled 按钮

```html
<template>
  <var-space :size="[10, 10]">
    <var-button :elevation="false">默认按钮</var-button>
    <var-button type="primary" :elevation="false">主要按钮</var-button>
    <var-button type="info" :elevation="false">信息按钮</var-button>
    <var-button type="success" :elevation="false">成功按钮</var-button>
    <var-button type="warning" :elevation="false">警告按钮</var-button>
    <var-button type="danger" :elevation="false">危险按钮</var-button>
  </var-space>
</template>
```

### Tonal 按钮

```html
<template>
  <var-space :size="[10, 10]">
    <var-button tonal>默认按钮</var-button>
    <var-button type="primary" tonal>主要按钮</var-button>
    <var-button type="info" tonal>信息按钮</var-button>
    <var-button type="success" tonal>成功按钮</var-button>
    <var-button type="warning" tonal>警告按钮</var-button>
    <var-button type="danger" tonal>危险按钮</var-button>
  </var-space>
</template>
```

### 外边框按钮

```html
<template>
  <var-space :size="[10, 10]">
    <var-button text outline>默认按钮</var-button>
    <var-button text outline type="primary">主要按钮</var-button>
    <var-button text outline type="info">信息按钮</var-button>
    <var-button text outline type="success">成功按钮</var-button>
    <var-button text outline type="warning">警告按钮</var-button>
    <var-button text outline type="danger">危险按钮</var-button>
  </var-space>
</template>
```

### 文字按钮

```html
<template>
  <var-space :size="[10, 10]">
    <var-button text>默认按钮</var-button>
    <var-button text type="primary">主要按钮</var-button>
    <var-button text type="info">信息按钮</var-button>
    <var-button text type="success">成功按钮</var-button>
    <var-button text type="warning">警告按钮</var-button>
    <var-button text type="danger">危险按钮</var-button>
  </var-space>
</template>
```

### 禁用状态

```html
<template>
  <var-space :size="[10, 10]">
    <var-button disabled>禁用状态</var-button>
    <var-button disabled text outline>禁用状态</var-button>
    <var-button disabled text>禁用状态</var-button>
  </var-space>
</template>
```

### 加载状态

```html
<template>
  <var-space :size="[10, 10]">
    <var-button loading type="primary">
      加载状态
    </var-button>
    <var-button loading type="info" loading-type="rect">
      加载状态
    </var-button>
    <var-button loading type="success" loading-type="disappear">
      加载状态
    </var-button>
    <var-button loading type="danger" loading-type="cube">
      加载状态
    </var-button>
    <var-button loading type="warning" loading-type="wave">
      加载状态
    </var-button>
  </var-space>
</template>
```

### 按钮尺寸

```html
<template>
  <var-space align="center" :size="[10, 10]">
    <var-button type="primary">常规按钮</var-button>
    <var-button type="success" size="small">小型按钮</var-button>
    <var-button type="warning" size="mini">迷你按钮</var-button>
    <var-button type="danger" size="large">大型按钮</var-button>
  </var-space>
</template>
```

### 块级按钮

```html
<template>
  <var-button block type="primary">块级按钮</var-button>
</template>
```

### 自定义颜色

```html
<template>
  <var-space :size="[10, 10]">
    <var-button color="#66bb6a" text-color="#fff">背景/文字</var-button>
    <var-button
      color="linear-gradient(to right bottom, #6750A4, #D0BCFF)"
      text-color="#fff"
    >
      使用渐变
    </var-button>
  </var-space>
</template>
```

### Tonal 圆形按钮

```html
<template>
  <var-space :size="[10, 10]">
    <var-button type="primary" round tonal>
      <var-icon name="plus" />
    </var-button>
    <var-button type="info" round tonal>
      <var-icon name="information" />
    </var-button>
    <var-button type="success" round tonal>
      <var-icon name="check" />
    </var-button>
    <var-button type="warning" round tonal>
      <var-icon name="warning" />
    </var-button>
    <var-button type="danger" round tonal>
      <var-icon name="window-close" />
    </var-button>
  </var-space>
</template>
```

### 透明圆形按钮

```html
<template>
  <var-space :size="[10, 10]">
    <var-button round text>
      <var-icon name="bookmark" />
    </var-button>
    <var-button type="primary" round text>
      <var-icon name="plus" />
    </var-button>
    <var-button type="info" round text>
      <var-icon name="information" />
    </var-button>
    <var-button type="success" round text>
      <var-icon name="check" />
    </var-button>
    <var-button type="warning" round text>
      <var-icon name="warning" />
    </var-button>
    <var-button type="danger" round text>
      <var-icon name="window-close" />
    </var-button>
  </var-space>
</template>
```

### FAB 按钮

```html
<template>
  <var-space :size="[10, 10]">
    <var-button type="primary" fab tonal>
      <var-icon name="plus" :size="24" />
    </var-button>
    <var-button type="info" fab tonal>
      <var-icon name="information" :size="24" />
    </var-button>
    <var-button type="success" fab tonal>
      <var-icon name="check" :size="24" />
    </var-button>
  </var-space>
</template>
```

### 注册事件

```html
<script setup>
import { Snackbar } from '@varlet/ui'

function handleClick() {
  Snackbar.success('点击成功')
}

function handleTouchstart() {
  Snackbar.success('触摸成功')
}

function handleAutoLoadingClick() {   
  return new Promise((resolve) => {
    setTimeout(resolve, 2000)
  })
}
</script>

<template>
  <var-space :size="[10, 10]">
    <var-button type="success" @click="handleClick">点击</var-button>
    <var-button type="success" @touchstart="handleTouchstart">触摸</var-button>
    <var-button
      type="success"
      auto-loading
      @click="handleAutoLoadingClick"
    >
      自动 loading
    </var-button>
  </var-space>
</template>
```

### 按钮组主题色

```html
<template>
  <var-space :size="[10, 10]">
    <var-button-group type="default">
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
    </var-button-group>
  
    <var-button-group type="primary">
      <var-button type="primary">按钮</var-button>
      <var-button type="primary">按钮</var-button>
      <var-button type="primary">按钮</var-button>
    </var-button-group>
  </var-space>
</template>
```

### 按钮组尺寸

```html
<template>
  <var-space :size="[10, 10]">
    <var-button-group type="primary" size="normal">
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
    </var-button-group>
  
    <var-button-group type="primary" size="large">
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
    </var-button-group>
  </var-space>
</template>
```

### 按钮拆分

```html
<template>
  <var-menu placement="bottom" same-width :offset-y="6">
    <var-button-group type="primary">
      <var-button @click.stop>按钮拆分</var-button>
      <var-button style="padding: 0 6px;">
        <var-icon name="menu-down" :size="24" />
      </var-button>
    </var-button-group>

    <template #menu>
      <var-cell ripple>按钮拆分</var-cell>
      <var-cell ripple>按钮拆分</var-cell>
      <var-cell ripple>按钮拆分</var-cell>
    </template>
  </var-menu>
</template>
```

### 按钮组模式

```html
<template>
  <var-space :size="[10, 10]">
    <var-button-group type="primary" mode="text">
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
    </var-button-group>
  
    <var-button-group type="primary" mode="outline">
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
    </var-button-group>

    <var-button-group mode="tonal">
      <var-button type="warning">
        <var-icon name="warning" />
      </var-button>
      <var-button type="info">
        <var-icon name="information" />
      </var-button>
      <var-button type="success">
        <var-icon name="check" />
      </var-button>
    </var-button-group>
  
    <var-button-group type="primary">
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
    </var-button-group>
  </var-space>
</template>
```

### 自定义按钮组颜色

```html
<template>
  <var-button-group type="primary" color="linear-gradient(to bottom right, #6750A4, #D0BCFF)">
    <var-button>按钮</var-button>
    <var-button>按钮</var-button>
    <var-button>按钮</var-button>
  </var-button-group>
</template>
```

### 按钮组竖直排列

```html
<template>
  <var-space :size="[10, 10]">
    <var-button-group type="primary" mode="text" vertical>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
    </var-button-group>
  
    <var-button-group type="primary" mode="outline" vertical>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
    </var-button-group>

    <var-button-group mode="tonal" vertical>
      <var-button type="warning">
        <var-icon name="warning" />
      </var-button>
      <var-button type="info">
        <var-icon name="information" />
      </var-button>
      <var-button type="success">
        <var-icon name="check" />
      </var-button>
    </var-button-group>
  
    <var-button-group type="primary" vertical>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
      <var-button>按钮</var-button>
    </var-button-group>
  </var-space>
</template>
```

## API

### 属性

#### Button Props

| 参数               | 说明                                                              | 类型       | 默认值            |
|------------------|-----------------------------------------------------------------|----------|----------------|
| `type`           | 类型，可选值为 `default` `primary` `info` `success` `warning` `danger` | _string_ | `default`      |
| `native-type`    | 原生类型，可选值为 `button` `submit` `reset`                             | _string_ | `button`       |
| `size`           | 尺寸，可选值为 `normal` `mini` `small` `large`                         | _string_ | `normal`       |
| `tonal` ***3.18.0*** | 是否使用 tonal 样式，等同于 `icon-container` 且无海拔                                                        | _boolean_ | `false`        |
| `loading`        | 加载状态                                                            | _boolean_ | `false`        |
| `loading-radius` | loading 的半径，只作用于 `loading-type="circle"` 时                      | _string \| number_        | `-` |
| `loading-type`   | loading 的类型，可选值为 `circle` `wave` `cube` `rect` `disappear`      | _string_ | `circle`       |
| `loading-size`   | loading 的尺寸，可选值为 `large` `normal` `small` `mini`                | _string_ | `-`       |
| `loading-color`  | loading 的颜色                                                     | _string_ | `currentColor` |
| `auto-loading`   | 自动 loading 模式，方便处理异步任务                                          | _boolean_ | `false`        |
| `round`          | 是否是圆形按钮                                                         | _boolean_ | `false`        |
| `fab` ***3.18.0*** | 是否是 FAB 按钮                                                    | _boolean_ | `false`        |
| `block`          | 是否是块级元素                                                         | _boolean_ | `false`        |
| `text`           | 是否是文字按钮                                                         | _boolean_ | `false`        |
| `icon-container` | 是否作为图标容器                                                        | _boolean_ | `false`        |
| `outline`        | 是否使用外边框                                                         | _boolean_ | `false`        |
| `disabled`       | 禁用状态                                                            | _boolean_ | `false`        |
| `ripple`         | 是否使用水波纹                                                         | _boolean_ | `true`         |
| `focusable` ***3.3.13***  | 是否可以被聚焦                                                         | _boolean_ | `true`         |
| `text-color`     | 文字颜色                                                            | _string_ | `-`            |
| `color`          | 背景颜色                                                            | _string_ | `-`            |
| `elevation`      | 海拔高度，可选值为 `true`、`false` 和 `0-24` 的等级                                                            | _string \| number \| boolean_ | `true`            |

#### ButtonGroup Props

| 参数          | 说明                                                               | 类型       | 默认值       |
|-------------|------------------------------------------------------------------|----------|-----------|
| `type`      | 按钮组类型，可选值为 `default` `primary` `info` `success` `warning` `danger` | _string_ | `default` |
| `size`      | 按钮组尺寸，可选值为 `normal` `mini` `small` `large`                       | _string_ | `normal`  |
| `mode`      | 按钮组模式，可选值为 `normal` `text` `outline` `tonal` `icon-container`                               | _string_ | `normal`       |
| `vertical`  | 按钮组是否竖直排列                                                        | _boolean_ | `false`   |
| `elevation`      | 按钮组海拔高度，可选值为 `true`、`false` 和 `0-24` 的等级 | _string \| number \| boolean_ | `true`            |
| `color`     | 按钮组背景颜色                                                          | _string_ | `-`       |
| `text-color` | 按钮组文字颜色                                                          | _string_ | `-`       |

### 事件

#### Button Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| `click` | 点击按钮时触发，在 `loading` 或 `disabled` 状态为 `true` 时不触发 | `event: Event` |
| `touchstart` | 触摸手指压下按钮时触发，在 `loading` 或 `disabled` 状态为 `true` 时不触发 | `event: Event` |

### 插槽

#### Button Slots

| 插槽名 | 说明 | 参数 |
| --- | --- | --- |
| `default` | 按钮内容 | `-` |

#### ButtonGroup Slots

| 插槽名 | 说明 | 参数 |
| --- | --- | --- |
| `default` | 按钮组内容 | `-` |

### 样式变量
以下为组件使用的 css 变量，可以使用 [StyleProvider 组件](https://varletjs.org/llms/zh-CN/style-provider.md) 进行样式定制。

#### Button Variables

| 变量名 | 默认值 |
| --- | --- |
| `--button-default-text-color` | `#555` |
| `--button-primary-text-color` | `var(--color-on-primary)` |
| `--button-danger-text-color` | `var(--color-on-danger)` |
| `--button-success-text-color` | `var(--color-on-success)` |
| `--button-warning-text-color` | `var(--color-on-warning)` |
| `--button-info-text-color` | `var(--color-on-info)` |
| `--button-default-color` | `#f5f5f5` |
| `--button-default-filled-color` | `#f5f5f5` |
| `--button-primary-color` | `var(--color-primary)`|
| `--button-danger-color` |  `var(--color-danger)`|
| `--button-success-color` | `var(--color-success)`|
| `--button-warning-color` |  `var(--color-warning)`|
| `--button-info-color` | `var(--color-info)`|
| `--button-default-icon-color` | `#555` |
| `--button-primary-icon-color` | `var(--color-on-primary-container)` |
| `--button-danger-icon-color` | `var(--color-on-danger-container)` |
| `--button-success-icon-color` | `var(--color-on-success-container)` |
| `--button-warning-icon-color` | `var(--color-on-warning-container)` |
| `--button-info-icon-color` | `var(--color-on-info-container)` |
| `--button-default-icon-container-color` | `#f5f5f5` |
| `--button-primary-icon-container-color` | `var(--color-primary-container)` |
| `--button-danger-icon-container-color` | `var(--color-danger-container)` |
| `--button-success-icon-container-color` | `var(--color-success-container)` |
| `--button-warning-icon-container-color` | `var(--color-warning-container)` |
| `--button-info-icon-container-color` | `var(--color-info-container)` |
| `--button-disabled-color` | `var(--color-disabled)`|
| `--button-disabled-text-color` | `var(--color-text-disabled)` |
| `--button-border-radius` | `4px` |
| `--button-mini-padding` | `0 9px` |
| `--button-small-padding` | `0 11px` |
| `--button-normal-padding` | `0 15px` |
| `--button-large-padding` | `0 22px` |
| `--button-round-padding` | `6px` |
| `--button-fab-size` | `56px` |
| `--button-fab-border-radius` | `16px` |
| `--button-mini-height` | `20px` |
| `--button-small-height` | `28px` |
| `--button-normal-height` | `36px` |
| `--button-large-height` | `44px` |
| `--button-mini-font-size` | `var(--font-size-xs)` |
| `--button-small-font-size` | `var(--font-size-sm)` |
| `--button-normal-font-size` | `var(--font-size-md)` |
| `--button-large-font-size` | `var(--font-size-lg)` |
