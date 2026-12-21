import CopyEmail from "~/components/CopyEmail";
import Headline from "~/components/Headline";
import Lead from "~/components/Lead";
import MagnetButton from "~/components/MagnetButton";
import NowCard from "~/components/NowCard";
import PageHead from "~/components/PageHead";
import SocialPills from "~/components/SocialPills";
import { home, profile } from "~/content";

export default function Home() {
  return (
    <>
      <PageHead title={home.title} description={home.description} />
      <Headline
        lines={home.headline}
        swap={{ word: `${profile.first}.`, to: `${profile.handle}.` }}
      />
      <SocialPills />
      <Lead segments={home.lead} />
      <NowCard
        action={
          <>
            <CopyEmail />
            <MagnetButton href={`mailto:${profile.email}`}>
              {home.now.sayHi}
            </MagnetButton>
          </>
        }
      />
    </>
  );
}
