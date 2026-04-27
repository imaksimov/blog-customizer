import { useState, useRef } from 'react';
import clsx from 'clsx';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';

import {
	ArticleStateType,
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	defaultArticleState,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
	setArticleDisplaySettings: (state: ArticleStateType) => void;
};
export const ArticleParamsForm = ({
	setArticleDisplaySettings,
}: ArticleParamsFormProps) => {
	const [isSettingsPanelOpen, setIsSettingsPanelOpen] = useState(false);
	const [draftArticleSettings, setDraftArticleSettings] =
		useState<ArticleStateType>(defaultArticleState);

	const settingsPanelRef = useRef<HTMLDivElement>(null);

	useOutsideClickClose({
		isOpen: isSettingsPanelOpen,
		rootRef: settingsPanelRef,
		onClose: () => setIsSettingsPanelOpen(false),
		onChange: setIsSettingsPanelOpen,
	});

	const toggleSettingsPanel = () =>
		setIsSettingsPanelOpen(!isSettingsPanelOpen);

	const handleFormSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setArticleDisplaySettings(draftArticleSettings);
		setIsSettingsPanelOpen(false);
	};

	const handleFormReset = () => {
		setDraftArticleSettings(defaultArticleState);
		setArticleDisplaySettings(defaultArticleState);
	};
	return (
		<>
			<ArrowButton isOpen={isSettingsPanelOpen} onClick={toggleSettingsPanel} />
			<aside
				ref={settingsPanelRef}
				className={clsx(
					styles.container,
					isSettingsPanelOpen && styles.container_open
				)}>
				<form
					className={styles.form}
					onSubmit={handleFormSubmit}
					onReset={handleFormReset}>
					<Text as='h2' size={31} weight={800} uppercase>
						Задайте параметры
					</Text>

					<Select
						title='Шрифт'
						selected={draftArticleSettings.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(selected) =>
							setDraftArticleSettings({
								...draftArticleSettings,
								fontFamilyOption: selected,
							})
						}
					/>

					<RadioGroup
						title='Размер шрифта'
						name='fontSize'
						selected={draftArticleSettings.fontSizeOption}
						options={fontSizeOptions}
						onChange={(selected) =>
							setDraftArticleSettings({
								...draftArticleSettings,
								fontSizeOption: selected,
							})
						}
					/>

					<Select
						title='Цвет шрифта'
						selected={draftArticleSettings.fontColor}
						options={fontColors}
						onChange={(selected) =>
							setDraftArticleSettings({
								...draftArticleSettings,
								fontColor: selected,
							})
						}
					/>

					<Separator />

					<Select
						title='Цвет фона'
						selected={draftArticleSettings.backgroundColor}
						options={backgroundColors}
						onChange={(selected) =>
							setDraftArticleSettings({
								...draftArticleSettings,
								backgroundColor: selected,
							})
						}
					/>

					<Select
						title='Ширина контента'
						selected={draftArticleSettings.contentWidth}
						options={contentWidthArr}
						onChange={(selected) =>
							setDraftArticleSettings({
								...draftArticleSettings,
								contentWidth: selected,
							})
						}
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
