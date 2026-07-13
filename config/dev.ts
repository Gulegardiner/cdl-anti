import type { UserConfigExport } from '@tarojs/cli'

// https://taro-docs.com/docs/next/config#%E5%BC%80%E5%8F%91%E7%8E%AF%E5%A2%83
export default {
  logger: {
    quiet: false,
    stats: true,
  },
  mini: {},
  h5: {},
} satisfies UserConfigExport
