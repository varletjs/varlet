import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vite-plus/test'
import { createApp, h, KeepAlive } from 'vue'
import Countdown from '..'
import { delay } from '../../utils/test'
import VarCountdown from '../Countdown'

test('countdown plugin', () => {
  const app = createApp({}).use(Countdown)
  expect(app.component(Countdown.name)).toBeTruthy()
})

describe('test countdown props', () => {
  test('format prop', async () => {
    const wrapper = mount(VarCountdown, {
      props: {
        time: 108000000,
        format: 'HH-mm-ss-SS',
      },
    })

    await delay(0)

    const reg = /(\d{2}-){3}\d{2}/
    expect(reg.test(wrapper.text())).toBe(true)

    wrapper.unmount()
  })

  test('autostart prop', async () => {
    const wrapper = mount(VarCountdown, {
      props: {
        time: 10800,
        autoStart: false,
      },
    })

    await delay(0)
    const text = wrapper.text()

    await delay(100)
    expect(wrapper.text()).toBe(text)

    wrapper.unmount()
  })
})

describe('test countdown events', () => {
  const onEnd = vi.fn()
  const onChange = vi.fn()

  test('onChange event', async () => {
    const wrapper = mount(VarCountdown, {
      props: {
        time: 1,
        onChange,
      },
    })

    await delay(10)
    expect(onChange).toHaveBeenCalled()
    expect(onChange.mock.calls[0][0]).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 1,
    })

    wrapper.unmount()
  })

  test('onEnd event', async () => {
    const wrapper = mount(VarCountdown, {
      props: {
        time: 1,
        onEnd,
      },
    })

    await delay(100)
    expect(onEnd).toBeCalledTimes(1)

    wrapper.unmount()
  })
})

describe('test countdown methods', () => {
  const Wrapper = {
    components: {
      [VarCountdown.name]: VarCountdown,
    },
    data() {
      return {
        time: 108000,
      }
    },
    template: `
      <var-countdown :time="time" ref="countdown" :auto-start="false"/>`,
  }

  test('countdown start method', async () => {
    let callCount = 0
    vi.spyOn(performance, 'now').mockImplementation(() => {
      callCount += 1
      return 1000 + 500 * callCount
    })

    const wrapper = mount(Wrapper)
    await delay(0)
    const text = wrapper.text()

    await delay(50)
    expect(wrapper.text()).toBe(text)

    wrapper.vm.$refs.countdown.start()

    await delay(600)
    expect(wrapper.text()).not.toBe(text)

    wrapper.unmount()
  })

  test('countdown pause method', async () => {
    const wrapper = mount(Wrapper)
    wrapper.vm.$refs.countdown.start()

    await delay(50)

    wrapper.vm.$refs.countdown.pause()
    const text = wrapper.text()

    await delay(50)
    expect(wrapper.text()).toBe(text)

    wrapper.unmount()
  })

  test('countdown reset method', async () => {
    vi.spyOn(performance, 'now').mockReturnValue(1000)

    const wrapper = mount(Wrapper)
    await delay(0)
    const text = wrapper.text()

    wrapper.vm.$refs.countdown.start()

    await delay(50)

    wrapper.vm.$refs.countdown.reset()

    await delay(50)
    expect(wrapper.text()).toBe(text)

    wrapper.unmount()
  })
})

describe('countdown after it ends', () => {
  let now = 0

  beforeEach(() => {
    now = 1000
    vi.spyOn(performance, 'now').mockImplementation(() => now)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  test('stays ended when reactivated in keep-alive', async () => {
    const onEnd = vi.fn()
    const wrapper = mount({
      props: { show: { type: Boolean, default: true } },
      render() {
        return h(KeepAlive, () => (this.show ? h(VarCountdown, { time: 3000, format: 'ss', onEnd }) : null))
      },
    })

    now += 3000
    await delay(50)
    expect(wrapper.text()).toBe('00')
    expect(onEnd).toHaveBeenCalledTimes(1)

    await wrapper.setProps({ show: false })
    await wrapper.setProps({ show: true })
    expect(wrapper.text()).toBe('00')

    now += 3000
    await delay(50)
    expect(onEnd).toHaveBeenCalledTimes(1)

    wrapper.unmount()
  })

  test('start method runs the countdown again', async () => {
    const onEnd = vi.fn()
    const wrapper = mount(VarCountdown, { props: { time: 3000, format: 'ss', onEnd } })

    now += 3000
    await delay(50)
    expect(wrapper.text()).toBe('00')

    wrapper.vm.start()
    await delay(0)
    expect(wrapper.text()).toBe('03')

    now += 3000
    await delay(50)
    expect(onEnd).toHaveBeenCalledTimes(2)

    wrapper.unmount()
  })
})
