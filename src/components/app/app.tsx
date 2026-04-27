import { CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from '../article/Article';
import { ArticleParamsForm } from '../article-params-form/ArticleParamsForm';
import { defaultArticleState } from './../../constants/articleProps';

import styles from './app.module.scss';

export const App = () => {
	//const [settings, setSettings] = useState(defaultArticleState);
	const [articleDisplaySettings, setArticleDisplaySettings] =
		useState(defaultArticleState);
	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': articleDisplaySettings.fontFamilyOption.value,
					'--font-size': articleDisplaySettings.fontSizeOption.value,
					'--font-color': articleDisplaySettings.fontColor.value,
					'--container-width': articleDisplaySettings.contentWidth.value,
					'--bg-color': articleDisplaySettings.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				setArticleDisplaySettings={setArticleDisplaySettings}
			/>
			<Article />
		</main>
	);
};
