//cmd

    //storage 
    const project = [];
    const history = [];
    let hIndex = 0;

    //cmd command
    const commands = {
        help: ()=> {"Command: help, ls, open <name>,clear"},
        ls: ()=> {projects.join("\n")},
        open: (arg) =>{
            if(!arg) return "usage: open <project-name>";
            if(projects.include(arg)){
                return `open project ${arg}...`;
            }
            return `Error: ${arg}, not found`;
        },
        clear: () =>{
            null;
        }
    };
    