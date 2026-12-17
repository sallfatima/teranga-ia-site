import TerangaSite from '../components/TerangaSite';
export default function Home() { return <TerangaSite language="fr"/>; }

// Static marketing pages are enhanced by a lightweight browser script.
export const config = { unstable_runtimeJS: false };
