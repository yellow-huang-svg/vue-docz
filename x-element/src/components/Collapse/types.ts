import type { Ref, InjectionKey } from 'vue'
export type NameType = string | number

export interface CollapseProps {
    modelValue: NameType[];
    accordion?: boolean // 手风琴效果
}
export interface CollapseItemProps {
    name: NameType;
    title?: string;
    disabled?: boolean;
}

export interface CollapseContext {
    activeNames: Ref<NameType[]>
    handleItemClick: (name: NameType) => void
}

export const collapseContextKey: InjectionKey<CollapseContext> = Symbol('collapseContextKey')

export interface CollapseEmits {
    (e: 'update:modelValue', values: NameType[]): void;
    (e: 'change', values: NameType[]): void;
}