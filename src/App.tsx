import { shouldPolyfill } from '@formatjs/intl-datetimeformat/should-polyfill.js';
import { useEffect, useState } from 'react';


function App({ locale }: { locale: string }) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const polyfill = async () => {
            if (shouldPolyfill(locale)) {
                await import(`@formatjs/intl-datetimeformat/locale-data/${locale}.js`);
            }
            setLoading(false);
        }

        polyfill()
    }, [locale]);


    if (loading) {
        return <div>Loading...</div>
    }

    return (
        <div>Some content</div>
    );
}

export default App;
