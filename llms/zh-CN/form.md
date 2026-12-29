# 表单

### 介绍

提供了对所有表单组件进行控制的能力。


### 表单示例

```html
<script setup>
import { computed, reactive, ref } from 'vue'

const formData = reactive({
  username: '',
  password: '',
  otp: '',
  email: '',
  date: '',
  datetimeRange: [],
  department: '',
  period: undefined,
  gender: undefined,
  license: false,
  range: 0,
  count: 0,
  group: [],
  score: 0,
  like: [],
  files: [],
  custom: false,
})
const form = ref(null)
const disabled = ref(false)
const readonly = ref(false)

const suggestions = computed(() =>
  ['@qq.com', '@163.com', '@gmail.com'].map((suffix) => {
    const [prefix] = formData.email.split('@')
    return {
      label: prefix + suffix,
      value: prefix + suffix,
    }
  })
)
</script>

<template>
  <var-form 
    ref="form" 
    :disabled="disabled"
    :readonly="readonly" 
    scroll-to-error="start"
    scroll-to-error-offset-y="14.4vmin"
  >
    <var-space direction="column" :size="['4vmin', 0]">
      <var-input
        v-model="formData.username"
        variant="outlined"
        placeholder="请输入用户名"
        :rules="[(v) => !!v || '用户名不能为空']"
      />
      <var-input
        v-model="formData.password"
        variant="outlined"
        type="password"
        placeholder="请输入密码"
        :rules="[(v) => !!v || '密码不能为空', (v) => v.length >= 8 || '密码长度不能低于8位']"
      />
      <var-auto-complete
        v-model="formData.email"
        variant="outlined"
        placeholder="请输入邮箱"
        :rules="[(v) => !!v || '邮箱不能为空']"
        :options="suggestions"
      />
      <var-date-input
        v-model="formData.date"
        variant="outlined"
        placeholder="请选择日期"
        :rules="[(v) => !!v || '必须选择一个日期']"
      />
      <var-date-input
        v-model="formData.datetimeRange"
        variant="outlined"
        type="datetime"
        range
        placeholder="请选择日期时间范围"
        :rules="[(v) => v.length === 2 || '必须选择一个日期时间范围']"
      />
      <var-select
        v-model="formData.department"
        variant="outlined"
        placeholder="请选择部门"
        :rules="[(v) => !!v || '必须选一个部门']"
      >
        <var-option label="吃饭部"  />
        <var-option label="睡觉部"  />
        <var-option label="打游戏部" />
      </var-select>
      <var-select
        v-model="formData.group"
        variant="outlined"
        multiple
        placeholder="请选择组织"
        :rules="[(v) => v.length >= 1 || '至少选择一个组织']"
      >
        <var-option label="吃饭组"  />
        <var-option label="睡觉组"  />
        <var-option label="打游戏组" />
      </var-select>
      <var-segmented-buttons
        v-model="formData.period"
        :rules="[(v) => !!v || '必须选择一个周期']"
      >
        <var-segmented-button checked-value="day">天</var-segmented-button>
        <var-segmented-button checked-value="week">周</var-segmented-button>
        <var-segmented-button checked-value="month">月</var-segmented-button>
      </var-segmented-buttons>
      <var-radio-group
        v-model="formData.gender"
        :rules="[(v) => !!v || '必须选择一个性别']"
      >
        <var-radio :checked-value="1">男</var-radio>
        <var-radio :checked-value="2">女</var-radio>
      </var-radio-group>
      <var-checkbox-group
        v-model="formData.like"
        :rules="[(v) => v.length > 0 || '至少选择一个爱好']"
      >
        <var-checkbox :checked-value="1">吃饭</var-checkbox>
        <var-checkbox :checked-value="2">睡觉</var-checkbox>
        <var-checkbox :checked-value="3">打游戏</var-checkbox>
      </var-checkbox-group>
      <var-rate
        v-model="formData.score"
        :rules="[(v) => v >= 3 || '必须大于2']"
      />
      <var-switch
        v-model="formData.license"
        variant
        :rules="[(v) => !!v || '您必须开启']"
      />
      <var-counter
        v-model="formData.count"
        :rules="[(v) => v > 10 || '必须大于10']"
      />
      <var-slider
        v-model="formData.range"
        :rules="[(v) => v > 10 || '必须大于10']"
      />
      <var-otp-input
        v-model="formData.otp"
        variant="outlined"
        :rules="[v => !!v || '验证码不能为空', (v) => v.length === 6 || '验证码长度必须为 6']"
      />
      <var-uploader
        v-model="formData.files"
        :rules="[(v) => v.length >= 1 || '至少上传一张图片']"
      />
    </var-space>

    <var-custom-form-component
      v-model="formData.custom"
      extra-message="附加信息"
      :rules="[(v) => !!v || '必须是对勾']"
    >
      点我切换
    </var-custom-form-component>
  </var-form>

  <var-space direction="column" :size="['4vmin', 0]">
    <var-button block type="danger" @click="form.reset()">
      清空表单
    </var-button>
    <var-button block type="warning" @click="form.resetValidation()">
      清空验证
    </var-button>
    <var-button block type="success" @click="form.validate()">
      触发验证
    </var-button>
    <var-button block type="info" @click="disabled = !disabled">
      表单禁用
    </var-button>
    <var-button block type="primary" @click="readonly = !readonly">
      表单只读
    </var-button>
  </var-space>
</template>
```

### 表单事件

您也可以使用表单事件去处理表单行为

```html
<script setup>
import { reactive } from 'vue'
import { Snackbar } from '@varlet/ui'

const formData = reactive({
  username: '',
  password: '',
})

function handleSubmit(valid) {
  Snackbar(`onSubmit: ${valid}`)
}

function handleReset() {
  Snackbar('onReset')
}
</script>

<template>
  <var-form @submit="handleSubmit" @reset="handleReset">
    <var-space direction="column" :size="[14, 0]">
      <var-input
        variant="outlined"
        placeholder="请输入用户名"
        :rules="v => !!v || '用户名不能为空'"
        v-model="formData.username"
      />
      <var-input
        variant="outlined"
        type="password"
        placeholder="请输入密码"
        :rules="[v => !!v || '密码不能为空', (v) => v.length <= 8 || '密码长度不能低于8位']"
        v-model="formData.password"
      />

      <var-space>
        <var-button type="primary" native-type="submit">
          提交
        </var-button>
        <var-button type="primary" native-type="reset">
          清空
        </var-button>
      </var-space>
    </var-space>
  </var-form>
</template>
```

### 自定义表单组件

如果希望自定义组件并接入表单组件的能力，案例如下。

```html
<script setup>
import { Form } from '@varlet/ui'
import { nextTick } from 'vue'

const props = defineProps({
  modelValue: Boolean,
  disabled: Boolean,
  readonly: Boolean,
  rules: {
    type: Array
  },
  validateTrigger: {
    type: Array,
    default: () => ['onToggle']
  },
  extraMessage: {
    type: String
  }
})

const emit = defineEmits(['update:modelValue'])

const { useForm, useValidation } = Form
const { errorMessage, validateWithTrigger: _validateWithTrigger, validate: _validate, resetValidation } = useValidation()
const { bindForm, form } = useForm()

const validate = () => _validate(props.rules, props.modelValue)

function reset() {
  emit('update:modelValue', false)
  resetValidation()
}

function validateWithTrigger(trigger) {
  nextTick(() => {
    const { validateTrigger, rules, modelValue } = props
    _validateWithTrigger(validateTrigger, trigger, rules, modelValue)
  })
}

function handleClick() {
  if (
    props.readonly ||
    props.disabled || 
    form?.readonly.value || 
    form?.disabled.value
  ) {
    return
  }

  emit('update:modelValue', !props.modelValue)
  validateWithTrigger('onToggle')
}

const apis = {
  reset,
  validate,
  resetValidation
}

defineExpose(apis)
bindForm?.(apis)
</script>

<template>
  <div
    class="var-custom-form-component"
    :class="{
      'var-custom-form-component--disabled': disabled || form?.disabled.value,
      'var-custom-form-component--error': errorMessage,
    }"
  >
    <div class="var-custom-form-component__container"  @click="handleClick">
      <var-icon
        class="var-custom-form-component__icon"
        :name="modelValue ? 'checkbox-marked-circle' : 'close-circle'"
        :transition="250"
      />
      <slot />
    </div>
    <var-form-details :error-message="errorMessage" :extra-message="extraMessage" />
  </div>
</template>

<style>
.var-custom-form-component {
  cursor: pointer;
}

.var-custom-form-component__container {
  display: flex;
  align-items: center;
}

.var-custom-form-component__icon {
  margin-right: 6px;
  font-size: 24px;
}
  
.var-custom-form-component--disabled {
  color: var(--color-text-disabled);
  cursor: not-allowed;
}
  
.var-custom-form-component--error {
  color: var(--color-danger);
}
</style>
```

## API

### 属性

#### Form Props

| 参数 | 说明                                        | 类型 | 默认值 |
| --- |-------------------------------------------| --- | -- |
| `readonly` | 是否只读                                      | _boolean_ | `false` |
| `disabled` | 是否禁用                                      | _boolean_ | `false` |
| `scroll-to-error` | 是否在校验不通过时滚动到不通过的表单项，可选值为 `start` `end` | _string_ | `-` |
| `scroll-to-error-offset-y` | 滚动到校验不通过的表单项的位置偏移量 | _number \| string_ | `0` |

#### FormDetails Props

| 参数              | 说明      | 类型 | 默认值 |
|-----------------|---------| --- | -- |
| `error-message` | 错误信息 | _string_ | `-` |
| `extra-message` | 附加信息 | _string_ | `-` |

### 方法

#### Form Methods

| 方法名 | 说明 | 参数 | 返回值 |
| --- | --- | --- | --- |
| `validate` | 触发所有表单组件的校验 | `-` | `valid: Promise<boolean>` |
| `resetValidation` | 清空所有表单组件的校验信息 | `-` | `-` |
| `reset` | 清空所有表单组件绑定的值和校验信息 | `-` | `-` |

### 事件

#### Form Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| `submit` | 表单提交时触发 | `valid: boolean` 是否通过表单验证 |
| `reset` | 表单清空时触发 | `-` |

### 插槽

#### Form Slots

| 插槽名 | 说明 | 参数 |
| --- | --- | --- |
| `default` | 表单内容 | `-` |

### 样式变量

以下为组件使用的 css 变量，可以使用 [StyleProvider 组件](https://varletjs.org/llms/zh-CN/style-provider.md) 进行样式定制。

#### FormDetails Variables

| 变量名                                   | 默认值 |
|---------------------------------------| --- |
| `--form-details-error-message-color`  | `var(--color-danger)` |
| `--form-details-extra-message-color`  | `#888` |
| `--form-details-margin-top`           | `6px` |
| `--form-details-font-size`            | `12px` |
| `--form-details-message-margin-right` | `4px` |
