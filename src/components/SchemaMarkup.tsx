import React from 'react';

export default function SchemaMarkup() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is a Pie Chart Maker and how does it work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A Pie Chart Maker is a specialized online data visualization tool that converts numerical data and categories into proportional, circular statistical graphics (pie and donut charts). By entering your categories and values, the tool automatically calculates the percentage of each segment relative to the total sum and draws accurate circular arc slices using vector mathematics.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is this pie chart maker really free with no sign up required?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, absolutely. Our pie chart maker requires no sign up, no email address, and no account creation. You can open the page, enter your data, customize your colors and typography, and download your finished charts immediately. There are zero hidden fees, trial periods, or credit card requirements.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will there be any watermark on my downloaded charts?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. All exported charts—whether downloaded as high-resolution PNG images or scalable vector SVG files—are 100% clean and free of watermarks or branding. You have complete commercial and personal usage rights for pitch decks, academic journals, blogs, social media, and client deliverables.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is my data secure and private when using this online tool?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Unlike traditional cloud tools that upload your sensitive spreadsheets to external servers, pie-chart-maker.org operates entirely client-side inside your browser runtime. None of your categories, financial figures, or confidential figures ever leave your local computer or smartphone.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I turn my pie chart into a modern donut chart?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'To switch from a standard pie chart to a donut chart, click on the "Style & 3D" tab above the editor and select "Donut Chart". You can adjust the cutout inner radius slider (from 20% to 75%) and configure a custom center metric, such as total sum or revenue target.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I export my chart with a transparent background?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. In the "Style & 3D" settings tab, simply toggle on "Transparent Background". When you download the chart as PNG or SVG, the background will be fully transparent, allowing seamless integration over dark slides, presentation templates, or website hero sections.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I import data directly from Microsoft Excel or Google Sheets?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! Click the "Paste CSV / Excel" button in the Data Slices tab. You can copy two columns (Category and Value) directly from Excel, Google Sheets, or Apple Numbers, paste them into the import box, and our parser will instantly generate your chart.',
        },
      },
      {
        '@type': 'Question',
        name: 'How are percentages calculated if my values do not add up to 100?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You do not need to worry about manual percentage calculations. The generator sums up all entered numeric values automatically to find the total, and then computes each slice proportional percentage using the formula: (Slice Value / Total Sum) × 100%. You can enter raw dollar amounts, hour counts, metric tons, or population figures.',
        },
      },
      {
        '@type': 'Question',
        name: 'How many slices should I ideally include in a readable pie chart?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Data visualization best practices recommend keeping pie charts between 3 and 7 slices. If you have more than 7 categories, human visual perception struggles to compare slice angles accurately. For datasets with numerous small categories, group the smallest ones into an "Other" or "Miscellaneous" slice, or consider using a horizontal bar chart.',
        },
      },
      {
        '@type': 'Question',
        name: 'What resolution are the downloaded PNG files?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can select between 1x (600px standard), 2x HD (1200px Retina display ready), and 4x Ultra HD (2400px print ready). For infinite resolution without pixelation at any scale, choose the "Download SVG" vector option.',
        },
      },
    ],
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Pie Chart Maker',
    alternateName: 'Free Online Pie Chart Generator',
    url: 'https://pie-chart-maker.org',
    description:
      'Free online pie chart maker and donut chart generator with no sign up required. Create, customize, and export high-resolution PNG and vector SVG charts without watermarks.',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'All (Web Browser)',
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
    },
    featureList: [
      'Pie chart maker no sign up required',
      'No watermark downloads',
      '100% Client-side data privacy',
      'Donut chart & Semi-circle gauge charts',
      '3D soft elevation shadow effect',
      'Vector SVG and 4x Ultra-HD PNG export',
      'Instant copy image to clipboard',
      'Import data from Excel and CSV',
      'Curated harmonic color palettes',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Pie Chart Maker',
    url: 'https://pie-chart-maker.org',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://pie-chart-maker.org/?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://pie-chart-maker.org',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Pie Chart Maker Tool',
        item: 'https://pie-chart-maker.org/#tool-builder',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
