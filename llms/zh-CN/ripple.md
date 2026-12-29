# 水波指令

### 介绍

元素点击时生成一个水波扩散的效果。

### 基本使用

```html
<template>
  <div class="ripple-example-block var-elevation--2" v-ripple>点击</div>
</template>

<style>
.ripple-example-block {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100px;
  user-select: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.25s;
 background-color: var(--color-surface-container-highest);
}
</style>
```

### 自定义颜色

```html
<template>
  <div class="ripple-example-block var-elevation--2" v-ripple="{ color: 'var(--color-warning)' }">
    点击
  </div>
</template>

<style>
.ripple-example-block {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100px;
  user-select: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.25s;
  background-color: var(--color-surface-container-highest);
}
</style>
```

### 禁用状态

```html
<template>
  <div class="ripple-example-block var-elevation--2" v-ripple="{ disabled: true }">
    点击
  </div>
</template>

<style>
.ripple-example-block {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100px;
  user-select: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.25s;
  background-color: var(--color-surface-container-highest);
}
</style>
```

## API

### 选项

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `color` | 水波纹的颜色 | _string_ | `currentColor` |
| `disabled` | 禁用状态 | _boolean_ | `false` |

### 样式变量

以下为组件使用的 css 变量，可以使用 [StyleProvider 组件](https://varletjs.org/llms/zh-CN/style-provider.md) 进行样式定制。

| 变量名 | 默认值 |
| --- | --- |
| `--ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` |
| `--ripple-color` | `currentColor` |
