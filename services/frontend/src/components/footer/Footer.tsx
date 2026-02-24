import logo from "../../../assets/images/logo/logo_pluri_final.svg"
import logoGithub from "../../../assets/images/logo/github.png"


const footerValues = [{
  id: 1,
  title: "Vento",
  list: ["Who are we", "How does it work", "Job"]
},
{
  id: 2,
  title: "Support",
  list: ["Help Center", "Community Rules", "Security Advices"],
},
{
  id: 3,
  title: "Legal",
  list: ["Legal Warning", "Private Policy", "Cookies", "Terms of use"],
},
{
  id: 4,
  title: "Services",
  list: ["Pricing", "Integration", "Documentation", "API"],
}
];

export const Footer = () => {

  const displayLists = footerValues.map(element => {
    return (
      <div key={element.id} className="flex flex-col gap-3">
        <div className="font-bold text-gray-700 text-sm">{element.title}</div>
        <ul className="space-y-1">
          {element.list.map(e => (
            <li key={e} className="text-gray-500 hover:text-gray-700 cursor-pointer text-xs">
              <a href="#">{e}</a>
            </li>
          ))}
        </ul>
      </div>
    );
  });

  return (

    <footer>
      <hr className="border-gray-200" />
      <div className="flex flex-col sm:flex-row items-center gap-2 justify-center max-w-6xl mx-auto py-8 w-full max-w-224">
        <div >
          <img
            src={logo}
            alt="logo vento"
            className="w-52 h-auto text-white"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5  gap-12 ">
          {displayLists}
        </div>
      </div>
      <hr className="border-gray-200" />
      <div className="flex justify-center gap-12  p-4">
        <div className="text-gray-400 text-xs">Barcelona, Campus 42</div>
        <img
          src={logoGithub}
          alt="logo github"
          className="w-4 h-4"
        />

        <div className="text-gray-400 text-xs">© 2026 Vento. All right reserved</div>
      </div>
    </footer>

  );
};