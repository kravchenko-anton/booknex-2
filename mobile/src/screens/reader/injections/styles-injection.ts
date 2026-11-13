import type { CustomizationStoreType } from '@/screens/reader/components/reader-customization/customization-store'
import { windowWidth } from '@/utils/dimensions'
import { Color } from '@/shared/colors'

export const injectStyle = (style: string) => `
	var existing = document.getElementById('reader-theme-style');
	if (existing) existing.remove();
	var styleTag = document.createElement('style');
	styleTag.id = 'reader-theme-style';
	styleTag.textContent = ${JSON.stringify(style)};
	(document.body || document.head).appendChild(styleTag);
	true;
		`
export const getStyleTag = ({
	fontSize,
	font: { fontFamily },
	padding,
	lineHeight,
	colorScheme: { colorPalette }
}: CustomizationStoreType) =>
	`
	html, body {
		margin: 0 !important;
		padding: 0 !important;
		background: ${colorPalette.background.normal} !important;
		color: ${colorPalette.text} !important;
		overflow-x: hidden !important;
		overscroll-behavior: none !important;
		-webkit-tap-highlight-color: transparent !important;
	}

	#reader-content {
		box-sizing: border-box !important;
		padding: ${padding}px !important;
		font-family: '${fontFamily}', sans-serif !important;
		font-size: ${fontSize}px !important;
		font-weight: 400 !important;
		line-height: ${lineHeight} !important;
		word-wrap: break-word !important;
		max-width: 100% !important;
		color: ${colorPalette.text} !important;
		user-select: text !important;
	}

	#reader-content, #reader-content * {
		font-family: '${fontFamily}', sans-serif !important;
	}

	span {
		color: ${colorPalette.text} !important;
	}
		p {
		color: ${colorPalette.text} !important;
	}
	li {
		color: ${colorPalette.text} !important;
	}
	a {
		color: ${colorPalette.text} !important;
	}
	#reader-content h1,
	#reader-content h2,
	#reader-content h3,
	#reader-content h4,
	#reader-content h5,
	#reader-content h6,
	#reader-content b,
	#reader-content strong {
		font-family: '${fontFamily}', sans-serif !important;
		font-weight: 700 !important;
	}
	h1 {
		font-size: ${fontSize * 1.6}px !important;
		color: ${colorPalette.primary} !important;
	}
	h2 {
		color: ${colorPalette.primary} !important;
		font-size: ${fontSize * 1.5}px !important;
	}
	h3 {
		color: ${colorPalette.primary} !important;
		font-size: ${fontSize * 1.4}px !important;
	}
	h4 {
		color: ${colorPalette.primary} !important;
		font-size: ${fontSize * 1.3}px !important;
	}
	h5 {
		font-size: ${fontSize * 1.2}px !important;
		color: ${colorPalette.primary} !important;
	}
	h6 {
		font-size: ${fontSize * 1.1}px !important;
		color: ${colorPalette.secondary} !important;
	}
	::selection {
		background: ${colorPalette.textSelection} !important;
		color: ${colorPalette.text} !important;
	}
	ul {
		color: ${colorPalette.text} !important;
		list-style-type: none;
	}
	ol {
	color: ${colorPalette.text} !important;
	list-style-type: none;
	}
	
	em {
		font-style: italic !important;
	}
	b {
		color: ${colorPalette.secondary} !important;
	}
	strong {
		color: ${colorPalette.text} !important;
	}
	i {
		font-style: normal !important;
		color: ${colorPalette.text} !important;
	}
	
	.finish-book-button {
		background: ${colorPalette.background.lighter} !important;
		color: ${colorPalette.text} !important;
				user-select: none !important;
				-webkit-user-select: none !important;
				-moz-user-select: none !important;
	}
	.finish-book-text {
		color: ${colorPalette.text} !important;
		display: flex;
	  align-items: center;
	  justify-content: space-between;
		font-size: 15px;
		width: 95%;
	}
	.finish-book-button-container {
		background: ${colorPalette.background.darker} !important;
	}

	mark {
		background: ${colorPalette.mark.background} !important;
		color: ${colorPalette.mark.text} !important;
		border-radius: 4px !important;
		padding-left: 4px !important;
		padding-right: 4px !important;
		&:hover {
		 background: ${colorPalette.mark.hoverBackground} !important;
	}
	}

	
				#select-menu {
        color: ${colorPalette.text} !important;
        padding: 0 !important;
        background: ${Color.transparent} !important;
        width: ${windowWidth * 0.95}px !important;
				z-index: 9999 !important;
    }


			.select-menu-reaction {
				display: flex;
				justify-content: space-between;
				align-items: center;
				width: 92% !important;
        min-height: 52px !important;
        background: ${colorPalette.background.lighter} !important;
        border-radius: 100px !important;
    		margin-left: auto !important;
				padding: 0 10px !important;
				box-sizing: border-box !important;
			}
		
		.select-menu-reaction .select-menu-reaction-item {
				appearance: none;
				border: 0;
				background: transparent;
				color: ${colorPalette.text} !important;
				font-size: 26px !important;
				line-height: 1 !important;
        padding: 8px 6px !important;
				margin: 0;
				cursor: pointer;
    }

    .select-default-menu {
    border-radius: 0px !important;
    margin-top: 5px !important;
    width: 70% !important;
    margin-left: 2% !important;
		background: ${colorPalette.background.lighter} !important;
    margin-right: 5% !important;
    display: block !important;
    margin-left: auto !important;
    
	    }
	    
	 .select-default-menu-item {
	    	display: flex !important;
	    	justify-content: start !important;
	    	gap: 20px !important;
	    	align-items: center !important;
	    	padding: 0 15px !important;
	    	height: 45px !important;	
	    	
	    	> p {
	    		font-size: 18px !important;
	    		color: ${colorPalette.text} !important;
	    		padding: 0;
	    		user-select: none !important;
	    	}
	    	> svg {
					width: 26px !important;
					height: 26px !important;
					min-width: 26px !important;
					min-height: 26px !important;
					stroke: ${colorPalette.text} !important;
					padding: 0;
	    	}
	    }
	    
	    :#select-default-menu-item:focus {
	    	background: ${colorPalette.background.lighter} !important;
	    }
    img {
    max-width: 80% !important;
    max-height: 100% !important;
		object-fit: contain !important;
    display: flex !important;
		margin-top: 20px !important;
		user-select: none !important;
    margin-bottom: 20px !important;
		margin-left: auto !important;
		margin-right: auto !important;
    }
	`
