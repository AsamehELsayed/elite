import AppLogoIcon from './app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 text-sidebar-primary-foreground shadow-lg">
                <AppLogoIcon className="size-5 stroke-current text-white" strokeWidth="2.5" />
            </div>
            <div className="ml-3 grid flex-1 text-left">
                <span className="truncate text-base font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
                    Elite
                </span>
                <span className="truncate text-xs text-muted-foreground font-medium">
                    Management System
                </span>
            </div>
        </>
    );
}
