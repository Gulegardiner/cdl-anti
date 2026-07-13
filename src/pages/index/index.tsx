import { Component } from 'react'
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { Cell, Button, Tag, Icon } from '@antmjs/vantui'
import { getDouyin_author_info } from '@/api/pythonApi'
import './index.scss'

interface IndexState {
  apiResult: string
  loading: boolean
}

export default class Index extends Component<{}, IndexState> {
  state: IndexState = {
    apiResult: '尚未调用',
    loading: false,
  }

  componentWillMount() {}

  componentDidShow() {}

  componentDidHide() {}

  // 测试调用接口
  handleTestApi = async () => {
    this.setState({ loading: true, apiResult: '请求中...' })
    try {
      const res = await getDouyin_author_info()
      console.log('接口调用成功:', res)
      const resultStr = typeof res === 'object' ? JSON.stringify(res, null, 2) : String(res)
      this.setState({
        apiResult: resultStr || '接口返回空数据',
        loading: false,
      })
      Taro.showToast({ title: '接口调用成功', icon: 'success' })
    } catch (err) {
      console.error('接口调用失败:', err)
      this.setState({
        apiResult: `错误: ${err}`,
        loading: false,
      })
      Taro.showToast({ title: '接口调用失败', icon: 'none' })
    }
  }

  render() {
    const { apiResult, loading } = this.state

    return (
      <View className="index">
        <View className="header">
          <View className="logo-wrapper">
            <Icon name="like-o" size={80} color="#1989fa" />
          </View>
          <View className="title">微信小程序</View>
          <View className="subtitle">
            <Tag type="primary" plain>Taro 4</Tag>
            <Tag type="success" plain>React 18</Tag>
            <Tag type="warning" plain>TypeScript</Tag>
          </View>
        </View>

        <View className="card">
          <Cell
            title="项目状态"
            value="初始化成功"
            isLink={false}
          />
          <Cell
            title="UI 组件库"
            value="@antmjs/vantui"
            isLink={false}
          />
          <Cell
            title="接口测试"
            value="/pythonApi/douyin_author_info"
            isLink={false}
          />
        </View>

        <View className="result-card">
          <View className="result-title">接口返回结果</View>
          <Text className="result-content">{apiResult}</Text>
        </View>

        <View className="action-area">
          <Button
            type="primary"
            block
            loading={loading}
            disabled={loading}
            onClick={this.handleTestApi}
          >
            {loading ? '请求中...' : '测试调用接口'}
          </Button>
        </View>
      </View>
    )
  }
}
