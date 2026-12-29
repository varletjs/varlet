# 卡片

### 介绍

展示有关单个主题的内容和操作。

### 基本使用

```html
<template>
  <var-card
    title="本草纲目"
    description="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。用我的方式，改写一部历史。没什么别的事，跟着我念几个字。山药当归枸杞 GO，山药 当归 枸杞 GO，看我抓一把中药，服下一帖骄傲~"
  />
</template>
```

### 显示副标题

```html
<template>
  <var-card
    title="本草纲目"
    subtitle="我表情悠哉 跳个大概"
    description="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。用我的方式，改写一部历史。没什么别的事，跟着我念几个字。山药当归枸杞 GO，山药 当归 枸杞 GO，看我抓一把中药，服下一帖骄傲~"
  />
</template>
```

### 显示图片

```html
<template>
  <var-card
    title="本草纲目"
    subtitle="我表情悠哉 跳个大概"
    description="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。用我的方式，改写一部历史。没什么别的事，跟着我念几个字。山药当归枸杞 GO，山药 当归 枸杞 GO，看我抓一把中药，服下一帖骄傲~"
    src="https://varletjs.org/cat.jpg"
  />
</template>
```

### 使用插槽

```html
<template>
  <var-card
    title="本草纲目"
    subtitle="我表情悠哉 跳个大概"
    description="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。用我的方式，改写一部历史。没什么别的事，跟着我念几个字。山药当归枸杞 GO，山药 当归 枸杞 GO，看我抓一把中药，服下一帖骄傲~"
    src="https://varletjs.org/cat.jpg"
  >
    <template #extra>
      <var-space>
        <var-button type="primary">操作 1</var-button>
        <var-button type="primary">操作 2</var-button>
      </var-space>
    </template>
  </var-card>
</template>
```

### 横向显示

```html
<template>
  <var-card 
    title="本草纲目"
    subtitle="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。用我的方式，改写一部历史。没什么别的事，跟着我念几个字。山药当归枸杞 GO，山药 当归 枸杞 GO，看我抓一把中药，服下一帖骄傲~"
    src="https://varletjs.org/cat.jpg"
    layout="row"
  >
    <template #extra>
      <var-button text round>
        <var-icon name="star" />
      </var-button>
      <var-button round text>
        <var-icon name="heart" />
      </var-button>
    </template>
  </var-card>
</template>
```

### 水波效果

```html
<template>
  <var-card
    title="本草纲目"
    subtitle="我表情悠哉 跳个大概"
    description="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。用我的方式，改写一部历史。没什么别的事，跟着我念几个字。山药当归枸杞 GO，山药 当归 枸杞 GO，看我抓一把中药，服下一帖骄傲~"
    ripple
  />
</template>
```

### 悬停高亮

```html
<template>
  <var-card
    hoverable
    title="本草纲目"
    subtitle="我表情悠哉 跳个大概"
    description="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。"
  />
</template>
```

### 自定义水波效果/悬停效果

```html
<template>
  <var-card
    :ripple="{ color: 'var(--color-primary)' }"
    :hoverable="{ color: 'var(--color-primary)' }"
    title="本草纲目"
    subtitle="我表情悠哉 跳个大概"
    description="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。"
  />
</template>
```

### 开启全屏

```html
<script setup>
import { ref } from 'vue'

const floating = ref(false)
</script>

<template>
  <var-card
    title="本草纲目"
    subtitle="我表情悠哉 跳个大概"
    src="https://varletjs.org/cat.jpg"
    v-model:floating="floating"
  >
    <template #extra>
      <var-button type="primary" @click="floating = true">开启全屏</var-button>
    </template>

    <template #floating-content>
      <var-divider dashed />
      
      <div class="card-example-text">
        如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。用我的方式，改写一部历史。没什么别的事，跟着我念几个字。山药当归枸杞 GO，山药 当归 枸杞 GO，看我抓一把中药，服下一帖骄傲~
      </div>
    </template>
  </var-card>
</template>

<style>
.card-example-text {
  padding: 14px;
  font-size: 14px;
  line-height: 28px;
}
</style>
```

### 外边框

```html
<template>
  <var-card
    variant="outlined"
    title="本草纲目"
    subtitle="我表情悠哉 跳个大概"
    description="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。用我的方式，改写一部历史。没什么别的事，跟着我念几个字。山药当归枸杞 GO，山药 当归 枸杞 GO，看我抓一把中药，服下一帖骄傲~"
  />
</template>
```


### 填充

```html
<template>
  <var-card
    variant="filled"
    title="本草纲目"
    subtitle="我表情悠哉 跳个大概"
    description="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。用我的方式，改写一部历史。没什么别的事，跟着我念几个字。山药当归枸杞 GO，山药 当归 枸杞 GO，看我抓一把中药，服下一帖骄傲~"
  />
</template>
```

### 弱背景色

`surface="low"` 可以弱化背景色，目前只作用在 MD3 暗色主题。

```html
<template>
  <var-card
    title="本草纲目"
    subtitle="我表情悠哉 跳个大概"
    description="如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。"
    surface="low"
  />
</template>
```

## API

### 属性

| 参数                  | 说明                                                     | 类型       | 默认值      |
|---------------------|--------------------------------------------------------|----------|----------|
| `variant`  ***3.5.4***           | 卡片外观，可选值 `standard` `outlined` `filled`            | _string_ | `standard`      |
| `title`             | 卡片标题                                                   | _string_ | `-`      |
| `subtitle`          | 卡片副标题                                                  | _string_ | `-`      |
| `description`       | 卡片描述                                                   | _string_ | `-`      |
| `elevation`      | 海拔高度，可选值为 `true`、`false` 和 `0-24` 的等级                                                            | _string \| number \| boolean_ | `true`            |
| `src`               | 图片地址                                                   | _string_ | `-`      |
| `layout`            | 排列方式，可选值为 `row` `column`                               | _string_ | `column` |
| `fit`               | 填充模式，可选值为 `fill` `contain` `cover` `none` `scale-down` | _string_ | `cover`  |
| `alt`               | 替代文本，和 img 标签原生属性一致                                                   | _string_ | `-`      |
| `image-height`      | 图片高度                                                   | _string \| number_  | `-`     |
| `image-width`       | 图片宽度                                                   | _string \| number_  | `-`     |
| `ripple`            | 是否开启水波，支持对象形式 `{ disabled?: boolean, color?: string }`                                                 | _boolean \| object_ | `false`  |
| `v-model:floating`          | 是否开启全屏                                                 | _boolean_ | `false`  |
| `floating-duration` | 开关全屏所需时间（ms）                                           | _number_ | `250`    |
| `hoverable`  ***3.16.0***      | 是否开启鼠标悬停效果，支持对象形式 `{ disabled?: boolean, color?: string }` | _boolean \| object_ | `false` |
| `surface`  ***3.16.0***        | 背景色预设，可选值 `low`，在 `variant` 为 `filled` 时无效，目前只作用在 MD3 暗色主题 | _string_ | `-`             |

### 事件

| 事件名  | 说明           | 参数           |
| ------- | -------------- | -------------- |
| `click` | 点击卡片时触发 | `event: Event` |

### 插槽

| 插槽名           | 说明      | 参数 |
|---------------|---------| ---- |
| `image`       | 自定义图片   | `-`  |
| `default` ***3.3.7***      | 自定义内容   | `-`  |
| `title`       | 自定义标题   | `slotClass: string` 标题样式  |
| `subtitle`    | 自定义副标题  | `slotClass: string` 副标题样式 |
| `description` | 自定义描述   | `slotClass: string` 描述样式 |
| `floating-content`     | 漂浮时显示的正文内容 | `-`  |
| `extra`       | 自定义底部内容 | `-`  |
| `close-button` | 自定义关闭按钮   | `-`  |

### 样式变量

以下为组件使用的 css 变量，可以使用 [StyleProvider 组件](https://varletjs.org/llms/zh-CN/style-provider.md) 进行样式定制。

| 变量名                                 | 默认值                  |
|-------------------------------------|----------------------|
| `--card-background`                 | `var(--color-surface-container-highest)`               |
| `--card-surface-low-background`     | `var(--color-surface-container-highest)`               |
| `--card-outlined-background`        | `transparent` |
| `--card-filled-background`          | `hsla(0, 0%, 93%, 1)` |
| `--card-padding`                    | `0px 0 15px 0`       |
| `--card-border-radius`              | `4px`                |
| `--card-outline-color`              | `var(--color-outline)` |
| `--card-image-width`                | `100%`               |
| `--card-row-image-width`            | `140px`              |
| `--card-image-height`               | `200px`              |
| `--card-row-image-height`           | `140px`              |
| `--card-title-color`                | `#333`               |
| `--card-title-font-size`            | `20px`               |
| `--card-title-padding`              | `0 12px`             |
| `--card-title-margin`               | `15px 0 0 0`         |
| `--card-title-row-margin`           | `12px 0`             |
| `--card-content-padding`            | `0 16px`             |
| `--card-content-margin`             | `16px 0 0 0`         |
| `--card-content-color`              | `var(--color-on-surface-variant)`|
| `--card-content-font-size`          | `14px`               |
| `--card-content-row-margin`         | `16px 0 0 0`         |
| `--card-subtitle-color`             | `rgba(0, 0, 0, 0.6)` |
| `--card-subtitle-font-size`         | `14px`               |
| `--card-subtitle-padding`           | `0 13px`             |
| `--card-subtitle-margin`            | `10px 0 0 0`         |
| `--card-subtitle-row-margin`        | `-8px 0 0 0`         |
| `--card-description-color`          | `rgba(0, 0, 0, 0.6)` |
| `--card-description-font-size`      | `14px`               |
| `--card-description-margin`         | `20px 0 0 0`         |
| `--card-description-padding`        | `0 13px`             |
| `--card-footer-padding`             | `0 12px`             |
| `--card-footer-margin`              | `30px 0 0px 0`       |
| `--card-footer-right`               | `13px`               |
| `--card-footer-bottom`              | `9px`                |
| `--card-line-height`                | `22px`               |
| `--card-row-line-height`            | `1.5`                |
| `--card-floating-buttons-bottom`    | `16px`               |
| `--card-floating-buttons-right`     | `16px`               |
| `--card-floating-buttons-color`     | `#fff`               |
| `--card-close-button-icon-size`     | `24px`               |
| `--card-close-button-size`          | `56px`               |
| `--card-close-button-primary-color` | `#212121`            |
| `--card-close-button-text-color` | `#fff`            |
| `--card-close-button-border-radius` | `50%` |
