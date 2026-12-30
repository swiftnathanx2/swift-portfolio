type SocialLink = { label: string; url: string };
type StackGroup = { title: string; items: string[] };

export const profile = {
  name: "Nyoh Jonathan Smith K.",
  role: "Fullstack Developer based in Yaounde, Cameroon",
  intro:
    "I'm a linguist by training, an IT technician by experience, and a web developer by practice. I enjoy understanding how things work, solving problems, and building useful things for the web.",
  links: [
    { label: "Github", url: "https://github.com/swiftx2" },
    {
      label: "LinkedIn",
      url: "www.linkedin.com/in/nyoh-jonathan-smith-kakiyi-1745a1328",
    },
    { label: "Email", url: "mailto:swiftnathan702@gmail.com" },
  ] satisfies SocialLink[],
  stack: [
    {
      title: "Languages",
      items: ["HTML", "CSS", "Bash", "Javascript", "Typescript", "SQL", "Git"],
    },
    {
      title: "Frameworks & Tools",
      items: ["React", "Vite", "Astro", "Nextjs", "Nodejs", "Express"],
    },
  ] satisfies StackGroup[],
};
