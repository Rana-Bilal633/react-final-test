// Debugging means searching the hiddens errors and bugs which slowers and effects the application negatively
// Common issues:
// 1. State bug:in this error, the state changes but the ui doesnot changes
// as we write : state = state.count++it is wrong way 
// the write way is : setCount(prev => prev+1)

//  2. infinite usestate rendering: in this bug the useEffect hook doesnot renders properly 
    //  useEffect(()=> {
   //      setCount(prev => prev+1)
//    })     thus is is the wrong way it doesnot give the dependies which causes infinite useeffect loop
// correct is :
 //  useEffect(()=> {
   //      setCount(prev => prev+1)
//    }, [])

// 3. undefined state: this bug occurs when we set the name coming from api or object and thus it will be crashed it shoed undefined as:
//  <h1>{user.name}<h1> it causes error
// fix way:
// <h1>{user?.name}<h1>
