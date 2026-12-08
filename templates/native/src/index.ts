import { AppRoot, $AdoptedStyle } from 'nubond';

import sharedComponentsStyle from './styles/shared/components.scss';

import { Button, ButtonDefinition, TextInput, TextInputDefinition, Badge, BadgeDefinition,
         MenuButton, MenuButtonDefinition, MenuItem, MenuItemDefinition, MenuList, MenuListDefinition, Menu, MenuDefinition,
         ToggleButton, ToggleButtonDefinition, Tablist, TablistDefinition, Tab, TabDefinition, Switch, SwitchDefinition } from '@fluentui/web-components';
import { webDarkTheme, webLightTheme, Theme } from '@fluentui/tokens';

import { FluentIcon } from '@shared/components/fluent-icon/fluent-icon';
import { FluentSeparator } from '@shared/components/fluent-separator/fluent-separator';
import { Tooltip } from '@shared/aspects/tooltip/tooltip';

import { Main } from './pages/main/main'; 

@AppRoot({ 
    showDebugInfo: true
},
'/#[page=main]',
[$AdoptedStyle('shared-components', sharedComponentsStyle)],
Main, 
FluentIcon, FluentSeparator, Tooltip
)
export class App {
    constructor() {
        //set default stylesheets
        this.addAdoptedStylesheets(`html {
    ${this.getStyleVars(webLightTheme)}
    @media (prefers-color-scheme: dark) { 
        ${this.getStyleVars(webDarkTheme)}
    }
}`);

        //register fluent components | https://storybooks.fluentui.dev/web-components/?path=/docs/concepts-introduction--docs
        Button.define(ButtonDefinition);
        TextInput.define(TextInputDefinition);
        Badge.define(BadgeDefinition);
        MenuButton.define(MenuButtonDefinition);
        MenuItem.define(MenuItemDefinition);
        MenuList.define(MenuListDefinition);
        Menu.define(MenuDefinition);
        ToggleButton.define(ToggleButtonDefinition);
        Tablist.define(TablistDefinition);
        Tab.define(TabDefinition);
        Switch.define(SwitchDefinition);
    }

    private getStyleVars(theme: Theme & {[key: string]: number | string}): string {
        return Object.getOwnPropertyNames(theme).map(el => `--${el}: ${theme[el]};`).join(' ');
    }

    private addAdoptedStylesheets(...data: Array<string>): void {
        for (const el of data) {
            const cssStyleSheet = new CSSStyleSheet();
            cssStyleSheet.replaceSync(el);
            document.adoptedStyleSheets.push(cssStyleSheet);
        }
    }
}