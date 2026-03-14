import logo from "../../../assets/images/logo/logo_pluri_final.svg"
import logoGithub from "../../../assets/images/logo/github.png"
import { useNavigate } from 'react-router'


const footerValues = [{
  id: 1,
  title: "Vento",
  details : [{
    description : "¿Quienes somos?",
    reference : "/about",
  }, 
  {
    description : "¿Como funciona?",
    reference : "/howitworks",
  }
  ],
},
{
  id: 2,
  title: "Informacion legal",
  details : [{
    description : "Terminos y Condiciones",
    reference : "/terms",
  }, 
  {
    description : "¿Como funciona?",
    reference : "https://github.com/Yeryalex",
  }  
  ],
},
{
  id: 3,
  title: "Soporte",
  details : [{
    description : "¿Quienes somos?",
    reference : "https://github.com/Yeryalex",
  }, 
  {
    description : "¿Como funciona?",
    reference : "https://github.com/Yeryalex",
  }  
  ],
}
];

export const Footer = () => {

  const navigate = useNavigate();

  const handleFooterPages = (path: string) => {

    navigate(path);
  }

  const displayLists = footerValues.map(element => {
    return (
      <div key={element.id} className="flex flex-col gap-3">
        <div className="font-bold text-gray-700 text-sm">{element.title}</div>
        <ul className="space-y-1">
          {element.details.map(e => (
            <li onClick={() => handleFooterPages(e.reference)} key={e.description} className="text-gray-500 hover:text-gray-700 cursor-pointer text-xs">
              {e.description}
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
       <a href="https://github.com/sneymz00/ft_Vento" target="_blank"> <img
          src={logoGithub}
          alt="logo github"
          className="w-4 h-4"
        />
        </a>
        <div className="text-gray-400 text-xs">© 2026 Vento. All right reserved</div>
      </div>
    </footer>
  );
};