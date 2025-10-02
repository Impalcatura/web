import Nav from "@/component/Nav"
import Search from "@/component/Search"
import { font } from "@/lib/font"
import { triviaTopics } from "@/lib/topics"
import Image from "next/image"
import { getLocale } from "../lib/i18n"


export default async function page() {
  const locale = await getLocale()
  const topics = triviaTopics[locale.lang]
  return <main
    lang={locale.lang}
    dir={locale.dir}
    className={`${font[locale.lang]} full col gap center`}
  >

    <Nav locale={locale} selector />
    <div style={{ flexGrow: 1 }} />

    <Image src='/icon.svg' alt="logo" width={200} height={200} priority />

    {/* SEARCH */}
    <h1>{locale.learnToday}</h1>
    <Search locale={locale} topics={topics} />
    <div style={{ flexGrow: 2 }} />

    {/* FOOTER */}
    <footer>
      <div className="row">
        <p>{locale.rights}</p>
        <div className="grow" />
        <p>{locale.version}</p>
      </div>
    </footer>
  </main>
}

