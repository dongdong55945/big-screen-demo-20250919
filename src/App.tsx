import { Button, Divider, Tag } from 'antd'
import { ThunderboltOutlined } from '@ant-design/icons'
import Screen16by9 from './layouts/Screen16by9'
import { StatCard } from './components/StatCard'

export default function App() {
  return (
    <Screen16by9>
      {/* 语义化：Block = dashboard */}
      <div className="dashboard">
        {/* Header：语义 header，元素 __header */}
        <header className="dashboard__header">
          <div className="dashboard__brand">
            <ThunderboltOutlined style={{ color: '#1677ff', fontSize: 20 }} />
            <span>大屏 demo250919</span>
            <Tag color="blue">16:9</Tag>
          </div>
          {/* Nav：语义 nav，元素 __nav */}
          <nav className="dashboard__nav" aria-label="主导航">
            <Button type="primary">动作一</Button>
            <Button>动作二</Button>
            <Button>动作三</Button>
          </nav>
        </header>

        {/* Main：语义 main，元素 __main */}
        <main className="dashboard__main">
          {/* 内容区：左侧（自适应） */}
          <section className="dashboard__content" aria-label="内容区">
            {/* 上：统计卡片（Flex 横向） */}
            <section
              className="dashboard__row"
              aria-label="概要统计"
              style={{ minHeight: 86 }}
            >
              <div className="dashboard__stats">
                <div className="dashboard__stat">
                  <StatCard title="访问量" value={12456} />
                </div>
                <div className="dashboard__stat">
                  <StatCard title="活跃用户" value={987} />
                </div>
                <div className="dashboard__stat">
                  <StatCard title="转化率" value={12.6} suffix="%" />
                </div>
                <div className="dashboard__stat">
                  <StatCard title="告警数" value={3} />
                </div>
              </div>
            </section>

            {/* 中：主画布（Flex 居中） */}
            <article className="dashboard__row dashboard__row--stretch" aria-label="主画布">
              <div className="dashboard__canvas">
                {/* 这里可以放图表/地图/自定义组件 */}
                <div style={{ opacity: 0.9 }}>
                  <strong>主画布区域</strong>
                  <Divider style={{ margin: '8px 0' }} />
                  <div style={{ fontSize: 12, opacity: 0.8 }}>
                    Flex Demo：当前元素使用 Flex 水平/垂直居中
                  </div>
                </div>
              </div>
            </article>

            {/* 预留练习区：语义 section（练习语义化 + BEM + 盒模型 + Flex） */}
            <section className="dashboard__practice" aria-label="练习区">
              {/* 练习建议：
                  1) 使用语义化标签再新增一个 section/article/aside
                  2) 按照 BEM 规范，为你的新区域命名（例如：dashboard__cards 或 dashboard__list）
                  3) 使用 Flex 布局让内部内容横向/纵向对齐
                  4) 修改 box model（padding/border/margin），观察变化
                  5) 在 :root 增加新的 CSS 变量，并应用到这里
              */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Button size="small" type="dashed">
                  练习：新增一个 BEM 元素
                </Button>
                <Button size="small" type="dashed">
                  练习：使用语义化 section
                </Button>
                <Button size="small" type="dashed">
                  练习：调整 padding/border/margin
                </Button>
              </div>
            </section>
          </section>

          {/* 侧栏：语义 aside（固定宽度） */}
          <aside className="dashboard__aside" aria-label="侧栏">
            <strong>侧栏</strong>
            <Divider style={{ margin: '8px 0' }} />
            <div>这里可以放筛选器、图例、说明文案等。</div>
            <div style={{ flex: 1 }} />
            <Button block>侧栏操作</Button>
          </aside>
        </main>

        {/* Footer：语义 footer */}
        <footer className="dashboard__footer">
          © 2025 大屏 demo250919 · Vite + React 18 + TypeScript + Ant Design 5
        </footer>
      </div>
    </Screen16by9>
  )
}
