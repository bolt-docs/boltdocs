import {
  Fragment,
  type ReactNode,
  useRef,
  useLayoutEffect,
  useEffect,
  useState,
} from 'react'
import {
  Dialog,
  Disclosure,
  DisclosurePanel,
  DisclosureTrigger,
  Modal,
  ModalOverlay,
} from '@bdocs/primitives'
import { cn } from '../utils/cn'
import { useUI } from '@bdocs/runtime'
import { Link } from './link'
import { ChevronRight } from '../ui-base/icons'
import type { ComponentBase } from './types'
import type { ComponentRoute } from '@bdocs/runtime'
import type { BoltdocsRoutePathWithFallback } from '@bdocs/runtime'
import {
  useSidebar,
  isRouteActive,
  type SidebarGroupData,
} from '@bdocs/runtime'
import { useLocalizedTo } from '@bdocs/runtime'
import {
  IconRenderer,
  resolveIcon,
  type IconValue,
} from '../ui-base/icon-renderer'

let sidebarScrollPos = 0

function getIcon(iconName?: string) {
  return resolveIcon(iconName)
}

/**
 * Internal Badge component for links.
 *
 * Carries no colors — the theme styles it via `data-badge`.
 */
function Badge({
  badge,
  badgeClassName,
}: {
  badge: ComponentRoute['badge']
  badgeClassName?: string
}) {
  const type = typeof badge === 'string' ? badge : badge?.text
  if (!type) return null

  return (
    <span
      data-badge={type}
      className={cn('bdocs-sidebar__badge', badgeClassName)}
    >
      {type}
    </span>
  )
}

/**
 * Desktop Sidebar Container
 */
export function SidebarRoot({ children, className }: ComponentBase) {
  return (
    <aside data-sidebar-root className={cn('bdocs-sidebar', className)}>
      {children}
    </aside>
  )
}

/**
 * Mobile Sidebar Modal
 */
export function SidebarMobile({
  children,
  className,
  overlayClassName,
  dialogClassName,
}: ComponentBase & { overlayClassName?: string; dialogClassName?: string }) {
  const { isSidebarOpen, closeSidebar } = useUI()

  return (
    <ModalOverlay
      isOpen={isSidebarOpen}
      onOpenChange={(open) => !open && closeSidebar()}
      isDismissable={true}
      className={cn('bdocs-sidebar__mobile-overlay', overlayClassName)}
    >
      {/* `Modal` renders nothing unless it is told the state: the overlay
          opens, and without this the drawer inside it never appears. */}
      <Modal
        isOpen={isSidebarOpen}
        className={cn('bdocs-sidebar__modal', className)}
      >
        <Dialog className={cn('bdocs-sidebar__dialog', dialogClassName)}>
          {children}
        </Dialog>
      </Modal>
    </ModalOverlay>
  )
}

/**
 * Shared Header for Sidebar
 */
export function SidebarHeader({ children, className }: ComponentBase) {
  return (
    <div className={cn('bdocs-sidebar__header', className)}>{children}</div>
  )
}

/**
 * Scrollable Content Wrapper
 *
 * The scroll container doubles as the semantic `<nav>` landmark. State and
 * scroll-position handling live here; all visuals belong to the theme.
 */
export function SidebarContent({
  children,
  className,
  label = 'Docs navigation',
}: ComponentBase & {
  /**
   * Accessible name for the nav landmark. Pages render multiple navs
   * (navbar links, sidebar); unlabeled landmarks fail axe's
   * `landmark-unique` rule.
   */
  label?: string
}) {
  const scrollRef = useRef<HTMLElement>(null)

  // Restore scroll position
  useLayoutEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = sidebarScrollPos
    }
  }, [])

  // Save scroll position
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const handleScroll = () => {
      sidebarScrollPos = el.scrollTop
    }
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      ref={scrollRef}
      data-sidebar-content
      aria-label={label}
      className={cn('bdocs-sidebar__content', className)}
    >
      {children}
    </nav>
  )
}

/**
 * Navigation Group
 */
export function SidebarGroup({
  title,
  icon: Icon,
  children,
  className,
  collapsible = false,
  collapsed = false,
  active = false,
  headerClassName,
  iconClassName,
  titleClassName,
  contentClassName,
  trailing,
  trailingClassName,
  renderTitle,
}: {
  title?: string
  icon?: IconValue
  collapsible?: boolean
  collapsed?: boolean
  active?: boolean
  headerClassName?: string
  iconClassName?: string
  titleClassName?: string
  contentClassName?: string
  trailing?: ReactNode
  /** Class name for the trailing element wrapper (non-collapsible header). */
  trailingClassName?: string
  renderTitle?: (props: { title?: string; isOpen: boolean }) => ReactNode
} & ComponentBase) {
  const [isOpen, setIsOpen] = useState(() => active || !collapsed)

  useEffect(() => {
    if (active) setIsOpen(true)
  }, [active])

  const titleContent = title && (
    <span className={cn('bdocs-sidebar__group-title', titleClassName)}>
      {Icon && (
        <IconRenderer
          icon={Icon}
          size={12}
          className={cn('bdocs-sidebar__group-icon', iconClassName)}
        />
      )}
      {title}
    </span>
  )

  // A static group has nothing to disclose, so it stays plain markup. The
  // collapsible branch hands state, aria-expanded, aria-controls and the
  // region pairing to the Disclosure primitive instead of owning them here.
  if (!collapsible) {
    return (
      <div
        data-group
        data-active={active || undefined}
        className={cn('bdocs-sidebar__group', className)}
      >
        {title &&
          (renderTitle ? (
            renderTitle({ title, isOpen: true })
          ) : (
            <h4
              className={cn(
                'bdocs-sidebar__group-header bdocs-sidebar__group-header--static',
                headerClassName,
              )}
            >
              {titleContent}
              {trailing && (
                <span
                  className={cn(
                    'bdocs-sidebar__group-trailing',
                    trailingClassName,
                  )}
                >
                  {trailing}
                </span>
              )}
            </h4>
          ))}
        <div className={cn('bdocs-sidebar__group-content', contentClassName)}>
          {children}
        </div>
      </div>
    )
  }

  return (
    <Disclosure
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      data-group
      data-active={active || undefined}
      data-collapsible
      className={cn('bdocs-sidebar__group', className)}
    >
      {title && (
        <DisclosureTrigger
          className={cn('bdocs-sidebar__group-header', headerClassName)}
        >
          {renderTitle ? (
            renderTitle({ title, isOpen })
          ) : (
            <>
              {titleContent}
              {trailing ?? (
                <ChevronRight
                  size={12}
                  data-open={isOpen || undefined}
                  className={cn(
                    'bdocs-sidebar__group-chevron',
                    isOpen && 'bdocs-sidebar__group-chevron--open',
                  )}
                />
              )}
            </>
          )}
        </DisclosureTrigger>
      )}
      <DisclosurePanel
        className={cn('bdocs-sidebar__group-content', contentClassName)}
      >
        {children}
      </DisclosurePanel>
    </Disclosure>
  )
}

/**
 * Sidebar Link
 */
export interface SidebarLinkProps extends ComponentBase {
  label: string
  href: BoltdocsRoutePathWithFallback
  active?: boolean
  icon?: IconValue
  badge?: ComponentRoute['badge']
  iconClassName?: string
  labelClassName?: string
  badgeClassName?: string
  trailing?: ReactNode
  depth?: number
}

export function SidebarLink({
  label,
  href,
  active,
  icon: Icon,
  badge,
  className,
  iconClassName,
  labelClassName,
  badgeClassName,
  children,
  trailing,
  depth,
}: SidebarLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null)

  // Keep the active link visible inside the scroll container.
  useEffect(() => {
    if (active && linkRef.current?.scrollIntoView) {
      linkRef.current.scrollIntoView({ block: 'nearest' })
    }
  }, [active])

  return (
    <Link
      ref={linkRef}
      href={href}
      // The sidebar is the densest cluster of destinations on a docs page and
      // readers scroll it rather than hover it, so warming on visibility is
      // where it pays off most.
      prefetch="viewport"
      data-active={active || undefined}
      data-depth={depth !== undefined ? depth : undefined}
      aria-current={active ? 'page' : undefined}
      className={cn('bdocs-sidebar__item', className)}
    >
      {Icon && (
        <IconRenderer
          icon={Icon}
          size={16}
          className={cn('bdocs-sidebar__item-icon', iconClassName)}
        />
      )}
      {children ?? (
        <span className={cn('bdocs-sidebar__item-label', labelClassName)}>
          {label}
        </span>
      )}
      {badge && <Badge badge={badge} badgeClassName={badgeClassName} />}
      {trailing}
    </Link>
  )
}

/**
 * Nested SubGroup
 */
export function SidebarSubGroup({
  label,
  href,
  active,
  icon: Icon,
  badge,
  isOpen,
  onToggle,
  children,
  className,
  rootClassName,
  linkClassName,
  contentClassName,
  toggleClassName,
  wrapperClassName,
  renderToggle,
  depth,
}: SidebarLinkProps & {
  isOpen: boolean
  onToggle: () => void
  children: ReactNode
  rootClassName?: string
  linkClassName?: string
  contentClassName?: string
  toggleClassName?: string
  /** Class name for the relative row that wraps the link and toggle. */
  wrapperClassName?: string
  renderToggle?: (props: { isOpen: boolean }) => ReactNode
}) {
  return (
    <Disclosure
      isOpen={isOpen}
      onOpenChange={() => onToggle()}
      className={cn('bdocs-sidebar__subgroup', rootClassName)}
    >
      <div className={cn('bdocs-sidebar__subgroup-wrapper', wrapperClassName)}>
        <SidebarLink
          label={label}
          href={href}
          active={active}
          icon={Icon}
          badge={badge}
          depth={depth}
          className={cn(
            'bdocs-sidebar__subgroup-link',
            linkClassName,
            className,
          )}
        />
        <DisclosureTrigger
          className={cn('bdocs-sidebar__toggle', toggleClassName)}
        >
          <button type="button">
            {renderToggle ? (
              renderToggle({ isOpen })
            ) : (
              <ChevronRight
                size={14}
                data-open={isOpen || undefined}
                className={cn(
                  'bdocs-sidebar__toggle-chevron',
                  isOpen && 'bdocs-sidebar__toggle-chevron--open',
                )}
              />
            )}
          </button>
        </DisclosureTrigger>
      </div>
      <DisclosurePanel
        className={cn('bdocs-sidebar__subgroup-content', contentClassName)}
      >
        {children}
      </DisclosurePanel>
    </Disclosure>
  )
}

/**
 * Automated single-route rendering primitive
 */
export interface SidebarItemProps extends ComponentBase {
  route: ComponentRoute
  activePath: string
  activeRoute?: ComponentRoute
  depth?: number
  renderItem?: (route: ComponentRoute, depth: number) => ReactNode
  classNames?: SidebarSlots
}

export function SidebarItem({
  route,
  activePath,
  activeRoute,
  className,
  depth = 0,
  renderItem,
  classNames,
}: SidebarItemProps) {
  const localizedHref = useLocalizedTo(route.path)
  const isCurrent =
    activePath ===
      (localizedHref.endsWith('/')
        ? localizedHref.slice(0, -1)
        : localizedHref) ||
    (!!activeRoute?.filePath &&
      !!route.filePath &&
      activeRoute.filePath === route.filePath)
  const hasChildren = !!route.routes?.length || !!route.subRoutes?.length
  const children = route.routes || route.subRoutes

  const shouldBeOpen =
    activePath.startsWith(localizedHref) ||
    (!!activeRoute?.filePath &&
      !!route.filePath &&
      activeRoute.filePath === route.filePath)
  const [isOpen, setIsOpen] = useState(() => shouldBeOpen)

  useEffect(() => {
    if (shouldBeOpen) setIsOpen(true)
  }, [shouldBeOpen])

  const renderChild = (subRoute: ComponentRoute) => (
    <Fragment key={subRoute.path}>
      {renderItem ? (
        renderItem(subRoute, depth + 1)
      ) : (
        <SidebarItem
          route={subRoute}
          activePath={activePath}
          activeRoute={activeRoute}
          depth={depth + 1}
          classNames={classNames}
        />
      )}
    </Fragment>
  )

  if (hasChildren) {
    return (
      <SidebarSubGroup
        label={route.title}
        href={route.path}
        active={isCurrent}
        icon={getIcon(route.icon)}
        badge={route.badge}
        isOpen={isOpen}
        onToggle={() => setIsOpen(!isOpen)}
        depth={depth}
        rootClassName={classNames?.subgroup}
        linkClassName={cn(classNames?.subgroupLink, className)}
        contentClassName={classNames?.subgroupContent}
        toggleClassName={classNames?.toggle}
        wrapperClassName={classNames?.subgroupWrapper}
      >
        {children?.map(renderChild)}
      </SidebarSubGroup>
    )
  }

  return (
    <SidebarLink
      label={route.title}
      href={route.path}
      active={isCurrent}
      icon={getIcon(route.icon)}
      badge={route.badge}
      depth={depth}
      className={cn(classNames?.item, className)}
      iconClassName={classNames?.itemIcon}
      labelClassName={classNames?.itemLabel}
      badgeClassName={classNames?.itemBadge}
    />
  )
}

/**
 * High-level automated routes data rendering primitive
 */
export interface SidebarSlots {
  /** Link root (leaf route) */
  item?: string
  /** Link leading icon */
  itemIcon?: string
  /** Link label */
  itemLabel?: string
  /** Link badge */
  itemBadge?: string
  /** Group root container */
  group?: string
  /** Group header (button or heading) */
  groupHeader?: string
  /** Group leading icon */
  groupIcon?: string
  /** Group title text */
  groupTitle?: string
  /** Group children wrapper */
  groupContent?: string
  /** Subgroup root container */
  subgroup?: string
  /** Subgroup link */
  subgroupLink?: string
  /** Subgroup children wrapper */
  subgroupContent?: string
  /** Subgroup link + toggle row */
  subgroupWrapper?: string
  /** Subgroup expand/collapse toggle */
  toggle?: string
}

export interface SidebarItemRenderProps {
  route: ComponentRoute
  activePath: string
  activeRoute?: ComponentRoute
  isActive: boolean
  depth: number
}

export interface SidebarGroupRenderProps {
  group: SidebarGroupData
  isGroupActive: boolean
  children: ReactNode
}

export interface SidebarItemsProps extends ComponentBase {
  routes: ComponentRoute[]
  /**
   * Per-piece class overrides merged over the default styles.
   */
  classNames?: SidebarSlots
  /**
   * Full render replacement for a single route node (leaf or subgroup).
   * Runs recursively for nested routes.
   */
  componentItem?: (props: SidebarItemRenderProps) => ReactNode
  /**
   * Full render replacement for a top-level group wrapper.
   */
  componentGroup?: (props: SidebarGroupRenderProps) => ReactNode
}

export function SidebarItems({
  routes,
  className,
  classNames,
  componentItem,
  componentGroup,
}: SidebarItemsProps) {
  const { merged, activePath, activeRoute, isGroupActive } = useSidebar(routes)

  const renderItem = (route: ComponentRoute, depth: number): ReactNode => {
    if (componentItem) {
      return componentItem({
        route,
        activePath,
        activeRoute,
        isActive: isRouteActive(route, activePath, activeRoute),
        depth,
      })
    }
    return (
      <SidebarItem
        route={route}
        activePath={activePath}
        activeRoute={activeRoute}
        depth={depth}
        renderItem={renderItem}
        classNames={classNames}
      />
    )
  }

  const renderedElements: ReactNode[] = []
  let currentUngrouped: ComponentRoute[] = []

  const pushUngrouped = () => {
    if (currentUngrouped.length > 0) {
      const routesToRender = [...currentUngrouped]
      renderedElements.push(
        <SidebarGroup
          key={`ungrouped-${routesToRender[0]?.path || 'root'}`}
          className={classNames?.group}
          headerClassName={classNames?.groupHeader}
          iconClassName={classNames?.groupIcon}
          titleClassName={classNames?.groupTitle}
          contentClassName={classNames?.groupContent}
        >
          {routesToRender.map((route) => (
            <Fragment key={route.path}>{renderItem(route, 0)}</Fragment>
          ))}
        </SidebarGroup>,
      )
      currentUngrouped = []
    }
  }

  for (const item of merged) {
    if (item.type === 'link') {
      currentUngrouped.push(item.route)
    } else {
      pushUngrouped()
      const groupActive = isGroupActive(item.group)
      const groupChildren = item.group.routes.map((route) => (
        <Fragment key={route.path}>{renderItem(route, 1)}</Fragment>
      ))
      renderedElements.push(
        componentGroup ? (
          <Fragment key={item.group.title}>
            {componentGroup({
              group: item.group,
              isGroupActive: groupActive,
              children: groupChildren,
            })}
          </Fragment>
        ) : (
          <SidebarGroup
            key={item.group.title}
            title={item.group.title}
            icon={getIcon(item.group.icon)}
            collapsible={item.group.collapsible}
            collapsed={item.group.collapsed}
            active={groupActive}
            className={classNames?.group}
            headerClassName={classNames?.groupHeader}
            iconClassName={classNames?.groupIcon}
            titleClassName={classNames?.groupTitle}
            contentClassName={classNames?.groupContent}
          >
            {groupChildren}
          </SidebarGroup>
        ),
      )
    }
  }
  pushUngrouped()

  return (
    <div className={cn('bdocs-sidebar__items', className)}>
      {renderedElements}
    </div>
  )
}

/**
 * Main Sidebar Export
 */
export const Sidebar = Object.assign(SidebarRoot, {
  Root: SidebarRoot,
  Mobile: SidebarMobile,
  Header: SidebarHeader,
  Content: SidebarContent,
  Group: SidebarGroup,
  Link: SidebarLink,
  SubGroup: SidebarSubGroup,
  Item: SidebarItem,
  Items: SidebarItems,
})

export default Sidebar
