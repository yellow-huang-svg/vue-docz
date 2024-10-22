import type { VNode } from "vue";
export type MessageType = 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface MessageProps {
    message?: string | VNode
    duration?: number
    showClose?: boolean
    type?: MessageType
    offset?: number
    onDestroy: () => void
}

export interface MessageContext {
    id: string
    vnode: VNode
    props: MessageProps
}

export type CreateMessageProps = Omit<MessageProps, 'onDestroy'>