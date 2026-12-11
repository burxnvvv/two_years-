import { Component, type ReactNode } from 'react'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="scene centred">
        <h1 className="headline">The story lost its place.</h1>
        <button className="btn" onClick={() => location.reload()}>Start it again</button>
      </main>
    )
  }
}
