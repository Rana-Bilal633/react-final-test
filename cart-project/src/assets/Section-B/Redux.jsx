// Redux: When we pass data via props and it sends data from page to page sequencely ..... when we are working in big projects and we have many pages if we want to sends data from one page to last page it will send from parent to first child then from first child to second child then to last child ...it will slowers the application in its solution we use redux 
    // It usually make a store room which stored the data which has to be used in pages ..... any child no matter first or last can take it from here and used directly in it it enhances the speed of the application 

// Store: it stores imoportant values which are used by any coponent directly
//Action : It tells redux what happened
// reducers: reducers are the functions that are responsible to handle the increent of values etc

// Mobx is also a component liburary that helps in stores values 

// tere are some differences in redux and mobx
// redux: it is normal in use,states are immutable,it is manual
// mobx: it is simplex , states are mutable , it is more autometic
