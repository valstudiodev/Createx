import { routes } from '@/app/routes/routes';
import '../styles/mainMenu.scss';
import { NavLink } from 'react-router';
import { MainMenuProps } from '../model/mainMenuTypes';
import { Logo } from '@/shared/ui/logoCreatex';
import { ButtonBasic } from '@/shared/ui/Button';
import AuthHeader from '@/widgets/Header/ui/AuthHeader';
import MobileMenu from '@/shared/ui/MobileMenu/ui/MobileMenu';
import { useEffect, useState } from 'react';
import useMediaQuery from '@/shared/lib/adaptive/useMediaQuery';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { selectAuthInitialized, selectAuthUser } from '@/features/auth/model/authSelector';
import LogoutButton from '@/features/auth/logout/ui/LogoutButton';
import AdminDashboard from '@/shared/ui/AdminDashboard/ui/AdminDashboard';
import { openAuthModal } from '@/widgets/auth-modal/model/authModalSlice';
import { routeMap } from '@/app/routes/routeMap';

function MainMenu({
  className = ''
}: MainMenuProps): React.JSX.Element {
  const classMainMenu = 'main-menu'

  const { t } = useTranslation()

  const dispatch = useAppDispatch()

  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const isInitialized = useAppSelector(selectAuthInitialized)
  const user = useAppSelector(selectAuthUser)
  const isAdmin = isInitialized && user?.role === 'admin'

  const isMobile = useMediaQuery('(max-width:530px)')

  useEffect(() => {
    document.documentElement.dataset.menuOpen = String(isMenuOpen)

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    }

    return () => {
      delete document.documentElement.dataset.menuOpen
      document.body.style.overflow = ''
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return (): void => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, []);

  const toggleMenu = (): void => {

    setIsMenuOpen(prev => !prev)
  }

  const closeMenu = (): void => {
    setIsMenuOpen(false)
  }

  const openLogin = (): void => {
    closeMenu()

    dispatch(openAuthModal({
      type: 'login'
    }))
  }

  const openSignup = (): void => {
    closeMenu()

    dispatch(openAuthModal({
      type: 'signup'
    }))
  }

  const mainLayoutRoute = routes[0]?.children?.find(
    (route) => route.path === '/'
  )

  const menuItems = (mainLayoutRoute?.children ?? []).filter(
    (route) => route.meta?.isInMenu,
  );

  return (
    <>
      <nav
        className={`${classMainMenu} ${className}`}
        aria-label="Main navigation"
      >
        <Logo />
        <ul className={`${classMainMenu}__list`}>
          {menuItems.map((route) => {
            const path = route.index ? '/' : route.path

            if (!path || !route.meta?.title) return null

            return (
              <li
                key={route.id ?? path}
                className={`${classMainMenu}__item`}
              >
                <NavLink
                  to={path ?? ''}
                  className={({ isActive }) => `${classMainMenu}__link ${isActive ? 'is-active' : ''}`}
                  end={Boolean(route.index)}
                  onClick={closeMenu}
                >
                  {route?.meta?.title && t(route?.meta?.title)}
                </NavLink>
              </li>

            )
          })}
          {isMobile && (
            <li className={`${classMainMenu}__item`}>
              <AuthHeader
                onLogin={openLogin}
                onSignup={openSignup}
              />
            </li>
          )}
        </ul>
        <div className={`${classMainMenu}__actions`}>
          <ButtonBasic
            to={routeMap.contacts.path}
            type='link'
            size='large'
            className={`${classMainMenu}__btn ${classMainMenu}__btn`}
          >
            {t('buttons.getConsultation')}
          </ButtonBasic>

          {!isMobile && !user && (
            <AuthHeader
              onLogin={openLogin}
              onSignup={openSignup}
            />
          )}

          {isInitialized && user && (
            <>
              <span className={`${classMainMenu}__email-user`}>{user.email}</span>

              <LogoutButton />
            </>
          )}

          {isAdmin && (<AdminDashboard />)}
        </div>

        <MobileMenu
          isOpen={isMenuOpen}
          onToggle={toggleMenu}
          className={`${className}__btn-menu`}
          color='var(--color-garay-900)'
        />
      </nav>
    </>
  );
}

export default MainMenu;