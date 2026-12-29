# 国际化

### 介绍

组件库使用中文作为默认语言，支持多语言切换。

### 多语言切换 (函数式)

使用 `Locale.add` 进行语言扩展。

```js
// playground-ignore
import { Locale } from '@varlet/ui'

Locale.add('en-US', Locale.enUS)
```

使用 `Locale.merge` 进行语言内容覆盖。

```js
// playground-ignore
Locale.merge('en-US', {
  dialogTitle: 'Hello'
})
```

使用 `Locale.use` 切换语言。

```js
// playground-ignore
Locale.use('en-US')
```

### 多语言切换 (组件声明式)

```html
<script setup>
import { ref } from 'vue'
import { Locale } from '@varlet/ui'

const date = ref('2021-04-08')
const locale = ref('zh-CN')
const messages = {
  'zh-CN': Locale.zhCN,
  'en-US': Locale.enUS
}

function switchLocale() {
  locale.value = locale.value === 'zh-CN' ? 'en-US' : 'zh-CN'
}
</script>

<template>
  <var-locale-provider :locale="locale" :messages="messages">
    <var-date-picker v-model="date" />
    <var-button type="primary" @click="switchLocale">切换</var-button>
  </var-locale-provider>
</template>
```

### DatePicker 标题格式化

语言包可以提供可选的 `datePickerFormatTitle` 函数，自定义单日期模式的标题。函数接收 `{ year, month, day, week, monthName, weekName }` 并返回字符串。`year`、`month`、`day` 为日期字符串，其中月、日补齐两位；`week` 为 `'0'`（周日）至 `'6'`（周六）的字符串。月份和星期名称来自当前语言包。

```js
Locale.merge('zh-CN', {
  datePickerFormatTitle: ({ year, month, day, weekName }) => `${year}-${month}-${day} ${weekName}`
})
```

传入 `LocaleProvider` 的语言包同样支持此函数。未提供函数时保留原有标题格式，范围和多选模式不受影响。

### 注意事项

- `Locale.use` 操作的是单例语言实例，请不要在服务端使用，推荐用于客户端渲染的场景。
- `LocaleProvider` 仅对组件包裹的子孙组件有效，对组件的函数式调用无效，推荐用于服务端渲染的场景。

### 目前支持的语言

| 语言名称 | 语言编码 | 语言包 | 支持版本 |
| --- | --- | --- | --- |
| `简体中文` | zh-CN | _Locale.zhCN_ | `v2.0.0` |
| `英语` | en-US| _Locale.enUS_ | `v2.0.0` |
| `繁体中文(台)` | zh-TW | _Locale.zhTW_ | `v2.17.0` |
| `繁体中文(港)` | zh-HK | _Locale.zhHK_ | `v2.17.0` |
| `波斯语` | fa-IR | _Locale.faIR_ | `v2.22.0` |
| `日语` | ja-JP | _Locale.jaJP_ | `v3.9.0` |
| `阿拉伯语` | ar-EG | _Locale.arEG_ | `v3.21.0` |
| `土耳其语` | tr-TR | _Locale.trTR_ | `v3.21.0` |
| `阿塞拜疆语` | az-AZ | _Locale.azAZ_ | `v3.21.0` |

## API

### 属性

#### LocaleProvider Props

| 参数         | 说明   | 类型                     | 默认值 | 
|--------------|---------------|--------------------------|---------| 
| `locale` | 当前语言 | _string_ | `zh-CN`    |
| `messages`    | 语言包      | _Record<string, Record<string, string>>_                 | `-`   |
| `tag`    | 自定义标签名      | _string_                 | `div`   |

### 插槽

#### LocaleProvider Slots

| 插槽名 | 说明 | 参数 |
| --- | --- | --- |
| `default` | 组件内容 | `-` |