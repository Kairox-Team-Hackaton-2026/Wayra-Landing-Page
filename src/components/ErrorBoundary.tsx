import { Component, type ErrorInfo, type ReactNode } from 'react'
import { I18nContext } from '../lib/i18n'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Wayra ErrorBoundary:', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <I18nContext.Consumer>
        {({ content }) => (
          <div className="grid min-h-screen place-items-center bg-white px-6 text-center text-black">
            <div>
              <p className="font-display text-2xl font-medium tracking-heading">
                {content.ui.errorTitle}
              </p>
              <p className="mt-2 text-sm text-black/60">{content.ui.errorBody}</p>
              <button
                type="button"
                className="mt-6 h-12 rounded-btn bg-black px-6 text-base tracking-heading text-white"
                onClick={() => window.location.reload()}
              >
                {content.ui.reload}
              </button>
            </div>
          </div>
        )}
      </I18nContext.Consumer>
    )
  }
}
