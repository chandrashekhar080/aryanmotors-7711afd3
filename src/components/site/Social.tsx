import { Facebook, Github, Instagram, Linkedin, MessageCircle, Youtube } from "lucide-react";

export const dealerSocial = [
  { label: "Facebook", href: "https://www.facebook.com/aryanmotorsjohndeerekhandwa", Icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/aryanmotors_john_deere/", Icon: Instagram },
  { label: "WhatsApp", href: "https://wa.me/919977768488", Icon: MessageCircle },
  { label: "YouTube", href: "https://www.youtube.com/results?search_query=Aryan+Motors+John+Deere", Icon: Youtube },
];
export const devSocial = [
  { label: "aka_shekhar GitHub", href: "https://github.com/chandrashekhar080/", Icon: Github },
  { label: "aka_shekhar Instagram", href: "https://www.instagram.com/aka_shekhar/", Icon: Instagram },
  { label: "aka_shekhar LinkedIn", href: "https://www.linkedin.com/in/chandrashekhar-ghosh-49a693297/", Icon: Linkedin },
];

export function SocialRow({ links, small }: { links: typeof dealerSocial; small?: boolean }) {
  return (
    <div className="flex gap-2">
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={`grid place-items-center rounded-full bg-deep-foreground/10 hover:bg-secondary hover:text-secondary-foreground ${small ? "size-8" : "size-10"}`}>
          <Icon className={small ? "size-4" : "size-5"} />
        </a>
      ))}
    </div>
  );
}
