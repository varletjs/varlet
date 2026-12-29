# 复选框

### 介绍

在一组备选项中进行多选。

### 基本使用

```html
<script setup>
import { ref } from 'vue'

const value = ref(false)
</script>

<template>
  <var-checkbox v-model="value">当前的值: {{ value }}</var-checkbox>
</template>
```

### 设置状态值

```html
<script setup>
import { ref } from 'vue'

const value = ref(0)
</script>

<template>
  <var-checkbox
    :unchecked-value="0"
    :checked-value="1"
    v-model="value"
  >
    当前的值: {{ value }}
  </var-checkbox>
</template>
```

### 修改图标和颜色

```html
<script setup>
import { ref } from 'vue'

const value = ref(false)
</script>

<template>
  <var-checkbox
    unchecked-color="var(--color-warning)" 
    checked-color="var(--color-danger)"
    v-model="value"
  >
    <template #unchecked-icon>
      <var-icon name="heart-half-full" />
    </template>
    <template #checked-icon>
      <var-icon name="heart" />
    </template>
    <template #default>
      当前的值: {{ value }}
    </template>
  </var-checkbox>
</template>
```

### 禁用

```html
<script setup>
import { ref } from 'vue'

const value = ref(false)
</script>

<template>
  <var-checkbox disabled v-model="value">当前的值: {{ value }}</var-checkbox>
</template>
```

### 只读

```html
<script setup>
import { ref } from 'vue'

const value = ref(false)
</script>

<template>
  <var-checkbox readonly v-model="value">当前的值: {{ value }}</var-checkbox>
</template>
```

### 不确定状态

```html
<script setup>
import { ref } from 'vue'

const value = ref(false)
const indeterminate = ref(true)
</script>

<template>
  <var-space :size="[0, 10]">
    <var-checkbox v-model="value" v-model:indeterminate="indeterminate">
      不确定状态的值: {{ value }}
    </var-checkbox>
    <var-button type="primary" @click="indeterminate = !indeterminate">切换</var-button>
  </var-space>
</template>
```

### 复选框组

在复选框组中，必须给 `checkbox` 设置 `checked-value` 用来标识，
复选框组会收集所有选择的标识。

```html
<script setup>
import { ref } from 'vue'

const value = ref([])
</script>

<template>
  <var-checkbox-group ref="group" v-model="value">
    <var-checkbox :checked-value="0">吃饭</var-checkbox>
    <var-checkbox :checked-value="1">睡觉</var-checkbox>
  </var-checkbox-group>
  <var-space :size="[0, 10]">
    <var-button
      type="primary"
      @click="$refs.group.checkAll()"
    >
      全选
    </var-button>
    <var-button
      type="primary"
      @click="$refs.group.inverseAll()"
    >
      反选
    </var-button>
  </var-space>
  <div>当前的值: {{ value }}</div>
</template>
```
### 选项式 API

通过 `options` 属性设置子元素。

```html
<script setup>
import { ref } from 'vue'

const value = ref([])
const options = ref([
  { label: '吃饭', value: 0 },
  { label: '睡觉', value: 1 },
  { label: '游戏', value: 2, disabled: true },
])
</script>

<template>
  <var-checkbox-group v-model="value" :options="options" />
  <div>当前的值: {{ value }}</div>
</template>
```

### 自定义字段

通过 `label-key` 和 `value-key` 属性自定义 `options` 中数据的格式。

```html
<script setup>
import { ref } from 'vue'

const value = ref([])
const options = ref([
  { name: '吃饭', id: 0 },
  { name: '睡觉', id: 1 },
  { name: '游戏', id: 2 },
])
</script>

<template>
  <var-checkbox-group v-model="value" :options="options" label-key="name" value-key="id" />
  <div>当前的值: {{ value }}</div>
</template>
```

### 垂直布局

```html
<script setup>
import { ref } from 'vue'

const value = ref([])
</script>

<template>
  <var-checkbox-group v-model="value" direction="vertical">
    <var-checkbox :checked-value="0">吃饭</var-checkbox>
    <var-checkbox :checked-value="1">睡觉</var-checkbox>
  </var-checkbox-group>
</template>
```

### 最大选中数量

在复选框组中，可以通过设置 `max` 属性来限制最大选中数量。

```html
<script setup>
import { ref } from 'vue'

const value = ref([])
</script>

<template>
  <var-checkbox-group v-model="value" :max="1">
    <var-checkbox :checked-value="0">吃饭</var-checkbox>
    <var-checkbox :checked-value="1">睡觉</var-checkbox>
  </var-checkbox-group>
</template>
```

### 复选框字段校验

```html
<script setup>
import { ref } from 'vue'

const value = ref([])
</script>

<template>
  <var-checkbox
    v-model="value"
    :rules="v => v || '请勾选'"
  >
    当前的值: {{ value }}
  </var-checkbox>
</template>
```

### 使用 Zod 校验复选框字段

```html
<script setup>
import { ref } from 'vue'
import { z } from 'zod'

const value = ref([])
</script>

<template>
  <var-checkbox
    v-model="value"
    :rules="z.boolean().refine(v => v, '请勾选')"
  >
    当前的值: {{ value }}
  </var-checkbox>
</template>
```

### 复选框组字段校验

```html
<script setup>
import { ref } from 'vue'

const value = ref([])
</script>

<template>
  <var-checkbox-group
    v-model="value"
    :rules="v => v.length === 2 || '请全选'"
  >
    <var-checkbox :checked-value="0">吃饭</var-checkbox>
    <var-checkbox :checked-value="1">睡觉</var-checkbox>
  </var-checkbox-group>
</template>
```

### 使用 Zod 校验复选框组字段

```html
<script setup>
import { ref } from 'vue'
import { z } from 'zod'

const value = ref([])
</script>

<template>
  <var-checkbox-group
    v-model="value"
    :rules="z.array(z.number()).length(2, '请全选')"
  >
    <var-checkbox :checked-value="0">吃饭</var-checkbox>
    <var-checkbox :checked-value="1">睡觉</var-checkbox>
  </var-checkbox-group>
</template>
```


## API

### 属性

#### CheckboxGroup Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `v-model` | 绑定的值 | _any[]_ | `[]` |
| `max` | 最大选择的数量 | _string \| number_ | `-` |
| `direction` | 布局方向，可选值为 `horizontal` `vertical` | _string_ | `horizontal` |
| `options` ***3.2.11*** | 指定可选项 | _CheckboxGroupOption[]_ | `[]` |
| `label-key` ***3.2.12*** | 作为 label 唯一标识的键名 | _string_ | `label` |
| `value-key` ***3.2.12*** | 作为 value 唯一标识的键名 | _string_ | `value` |
| `rules` | 验证规则，返回 `true` 表示验证通过，其它类型的值将转换为文本作为用户提示。自 `3.5.0` 开始支持 [Zod 验证](https://varletjs.org/llms/zh-CN/zodValidation.md)  | _((v: any[]) => any) \| ZodType \| Array<((v: any[]) => any) \| ZodType>_ | `-` |

#### CheckboxGroupOption 

| 参数 | 说明 | 类型             | 默认值       |
| ------- | --- |----------------|-----------|
| `label`    |    选项的标签    | _string \| VNode \| (option: CheckboxGroupOption, checked: boolean) => VNodeChild_      | `-`   |
| `value`  |    选项的值    | _any_      | `-`   |
| `disabled`    |    是否禁用   | _boolean_      | `-`   |

#### Checkbox Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `v-model` | 绑定的值 | _any_ | `false` |
| `checked-value` | 选中状态的值 | _any_ | `true` |
| `unchecked-value` | 未选中状态的值 | _any_ | `false` |
| `checked-color` | 选中状态的颜色 | _string_ | `-` |
| `unchecked-color` | 未选中状态的颜色 | _string_ | `-` |
| `icon-size` | 图标尺寸 | _string \| number_ | `-` |
| `disabled` | 是否禁用 | _boolean_ | `false` |
| `readonly` | 是否只读 | _boolean_ | `false` |
| `indeterminate` | 是否为不确定状态（样式优先级最高） | _boolean_ | `false` |
| `ripple` | 是否开启水波纹 | _boolean_ | `true` |
| `rules` | 验证规则，返回 `true` 表示验证通过，其它类型的值将转换为文本作为用户提示。自 `3.5.0` 开始支持 [Zod 验证](https://varletjs.org/llms/zh-CN/zodValidation.md)  | _(v: string) => any \| ZodType \| Array<(v: string) => any \| ZodType>_ | `-` |
| `tabindex` ***3.12.2*** | 与原生 input 的 tabindex 属性一致  | _string_ | `-` |

### 方法

#### CheckboxGroup Methods

| 方法名 | 说明 | 参数 | 返回值 |
| --- | --- | --- | --- |
| `validate` | 触发校验 | `-` | `valid: Promise<boolean>` |
| `resetValidation` | 清空校验信息 | `-` | `-` |
| `reset` | 清空绑定的值(设置为 `[]`)和校验信息 | `-` | `-` |
| `checkAll` | 全选 | `-` | `value: any[]` |
| `inverseAll` | 反选 | `-` | `value: any[]` |

#### Checkbox Methods

| 方法名 | 说明 | 参数 | 返回值 |
| --- | --- | --- | --- |
| `validate` | 触发校验 | `-` | `valid: Promise<boolean>` |
| `resetValidation` | 清空校验信息 | `-` | `-` |
| `reset` | 清空绑定的值(设置为 `unchecked-value`)和校验信息 | `-` | `-` |
| `toggle` | 切换选中状态，传 `checked-value` 为选中， `unchecked-value` 为取消选中，不传或其他情况为取反 | `value?: any` | `-` |

### 事件

#### CheckboxGroup Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| `change` | 变更时触发 | `value: any[]` |

#### Checkbox Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| `click` | 点击时触发 | `e: Event` |
| `change` | 状态变更时触发 | `value: any` |

### 插槽

#### CheckboxGroup Slots

| 插槽名 | 说明 | 参数 |
| --- | --- | --- |
| `default` | 复选框组的内容 | `-` |

#### Checkbox Slots

| 插槽名 | 说明 | 参数 |
| --- | --- | --- |
| `checked-icon` | 选中图标 | `-` |
| `unchecked-icon` | 未选中图标 | `-` |
| `indeterminate-icon` | 不确定状态图标 | `-` |
| `default` | 显示的文本 | `checked: boolean` 是否选中 |

### 样式变量
以下为组件使用的 css 变量，可以使用 [StyleProvider 组件](https://varletjs.org/llms/zh-CN/style-provider.md) 进行样式定制。

| 变量名 | 默认值 |
| --- | --- |
| `--checkbox-checked-color` | `var(--color-primary)` |
| `--checkbox-unchecked-color` | `#555` |
| `--checkbox-disabled-color` | `var(--color-text-disabled)` |
| `--checkbox-error-color` | `var(--color-danger)` |
| `--checkbox-action-padding` | `6px` |
| `--checkbox-text-color` | `#555` |
| `--checkbox-icon-size` | `24px` |
