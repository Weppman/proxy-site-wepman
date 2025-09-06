import CardNav from './react-bits/CardNav';

const Toolbar = () => {
  const items = [
    {
      label: "About",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "Company", ariaLabel: "About Company", href: "/about/company" },
        { label: "Careers", ariaLabel: "About Careers", href: "/about/careers" }
      ]
    },
    {
      label: "Order", 
      bgColor: "#170D27",
      textColor: "#fff",
      links: [
        { label: "Select Cards", ariaLabel: "Area Too Select Cards for printing", href: "/projects/featured" },
        { label: "Case Studies", ariaLabel: "Project Case Studies", href: "/projects/case-studies" }
      ]
    },
    {
      label: "Contact",
      bgColor: "#271E37", 
      textColor: "#fff",
      links: [
        { label: "Email", ariaLabel: "Email us", href: "/contact/email" },
        { label: "Twitter", ariaLabel: "Twitter", href: "/contact/twitter" },
        { label: "LinkedIn", ariaLabel: "LinkedIn", href: "/contact/linkedin" }
      ]
    }
  ];

  return (
    <CardNav
      logoAlt="Company Logo"
      items={items}
      baseColor="#fff"
      menuColor="#000"
      buttonBgColor="#111"
      buttonTextColor="#fff"
      ease="power3.out"
    />
  );
};

export default Toolbar;
