import type { VNode, ComponentInternalInstance } from "vue";
export type MessageType = 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface MessageProps {
    message?: string | VNode
    duration?: number
    showClose?: boolean
    type?: MessageType
    offset?: number
    id: string
    zIndex: number,
    transitionName?: string,
    onDestroy: () => void
}

export interface MessageContext {
    id: string
    vnode: VNode
    vm: ComponentInternalInstance
    props: MessageProps
    destroy: () => void
}

export type CreateMessageProps = Omit<MessageProps, 'onDestroy' | 'id' | 'zIndex'>