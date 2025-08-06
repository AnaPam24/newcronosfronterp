// ** React Imports
import { createContext, useEffect, useState, ReactNode } from 'react'

// ** Next Import
import { useRouter } from 'next/router'

// ** Axios
import axios from 'axios'

// ** Config
import authConfig from 'src/configs/auth'

// ** Types
import { AuthValuesType, RegisterParams, LoginParams, ErrCallbackType, UserDataType } from './types';

// ** Defaults
const apiUserInfo = `${authConfig.apiEndPoint}/${authConfig.apiUserInfo}`;

const defaultProvider: AuthValuesType = {
  user: null,
  loading: true,
  setUser: () => null,
  setLoading: () => Boolean,
  isInitialized: false,
  login: () => Promise.resolve(),
  logout: () => Promise.resolve(),
  setIsInitialized: () => Boolean,
  register: () => Promise.resolve()
}

const AuthContext = createContext(defaultProvider)

type Props = {
  children: ReactNode
}

const AuthProvider = ({ children }: Props) => {
  // ** States
  const [user, setUser] = useState<UserDataType | null>(defaultProvider.user)
  const [loading, setLoading] = useState<boolean>(defaultProvider.loading)
  const [isInitialized, setIsInitialized] = useState<boolean>(defaultProvider.isInitialized)



  // ** Hooks
  const router = useRouter()

  /**
   * Get all user product lines
   * @param storedToken 
   * @returns 
   */
  const getUserProductLines = async( storedToken: string, userId: number ) => {

    return await axios
      .get(`${apiUserInfo}/${userId}/lines` , {
        headers: {
          'Accept': 'application/json',
          Authorization: `Bearer ${storedToken}`            
        },
        params: {
          user_profile_id: userId
        }
      })
      .then( result => result.data.data)
      .catch( err => console.log( err ));

  }

  /**
   * Get all user product categories (for each line)
   * @param storedToken 
   * @returns 
   */
   const getUserProductCategories = async( storedToken: string, userId: number ) => {

    return await axios
      .get(`${apiUserInfo}/${userId}/product/categories` , {
        headers: {
          'Accept': 'application/json',
          Authorization: `Bearer ${storedToken}`            
        },
        params: {
          user_profile_id: userId
        }
      })
      .then( result => result.data.data )
      .catch( err => console.log( err ));

  }

  /**
   * Get all user products (for each product category)
   * @param storedToken 
   */
  const getUserProducts = async( storedToken: string, userId: number ) => {

    return await axios
      .get(`${apiUserInfo}/${userId}/categories/products` , {
        headers: {
          'Accept': 'application/json',
          Authorization: `Bearer ${storedToken}`            
        },
        params: {
          user_profile_id: userId
        }
      })
      .then( result => result.data.data )
      .catch( err => console.log( err ));

  }

  /**
   * 
   * @param loginParams 
   * @param storedToken
   * @returns boolean
   */
  const getMongoDBUser = async( loginParams: LoginParams, storedToken: string): Promise<boolean | void> => {

    return await axios
      .post(`${authConfig.apiEndPoint}/${authConfig.apiUserValidate}`,
        {
          username: loginParams.username,
          password: loginParams.password
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
            'Authorization': `Bearer ${storedToken}` 
          }
        }
      )
      .then( result => true ) // Si no da error esque lo encuentra
      .catch( err =>  false ); // Al dar error normalmente arrojará un 404 => no existe con esas credenciales en mongo

  }

  /**
   * 
   * @param profiles 
   * @returns 
   */
  const getClientProfile = ( profiles: object[]): number => {
    for (const profile of profiles) {
      if (profile.type == 2) {
        return profile.id
      }
    }

    return 0;
  }

  useEffect(() => {
    const initAuth = async (): Promise<void> => {
      setIsInitialized(true)
      const storedToken = window.localStorage.getItem(authConfig.storageTokenKeyName)!
      if (storedToken) {
        setLoading(true)
        await axios
          .get(`${authConfig.apiEndPoint}/${authConfig.apiMeEndpoint}` , {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${storedToken}`,
            }
          })
          .then(async response => {
            setLoading( false )
            
            // Get client profile ID type = 2!!
            const profileId = getClientProfile( response.data.data.profiles )
            
            const myLines = await getUserProductLines( storedToken, profileId ),
                  myProductCategories = await getUserProductCategories( storedToken, profileId ),
                  myProducts = await getUserProducts( storedToken, profileId );
                  
            const user = {
                    id: response.data.data.id,
                    id_profile: profileId,
                    email: response.data.data.email,
                    password: '',
                    username: response.data.data.username,
                    avatar: null,
                    fullName: `${response.data.data.first_name || ''} ${response.data.data.last_name || ''}`,
                    role: 'admin',
                    myLines: myLines,
                    myProductCategories: myProductCategories,
                    myProducts: myProducts
                  }

            setUser( user );

            await window.localStorage.setItem('userData', JSON.stringify(user))

          })
          .catch(() => {
            localStorage.removeItem('userData')
            localStorage.removeItem('refreshToken')
            localStorage.removeItem('accessToken')
            setUser(null)
            setLoading(false)
          })
      } else {
        setLoading(false)
      }
    }
    initAuth()
  }, [])

  const handleLogin = (params: LoginParams, errorCallback?: ErrCallbackType) => {
    axios
      .post(`${authConfig.apiEndPoint}/${authConfig.apiTokenEndPoint}`, params)
      .then(async res => {
        window.localStorage.setItem(authConfig.storageTokenKeyName, res.data.data.access)

        const validateMongoDB = await getMongoDBUser( params, window.localStorage.getItem(authConfig.storageTokenKeyName)! );

        // Enrique: Validate mongo USERS
        if ( !validateMongoDB ) {
          setUser(null)
          setIsInitialized(false)
          window.localStorage.removeItem('userData')
          window.localStorage.removeItem(authConfig.storageTokenKeyName)
          if (errorCallback) errorCallback( validateMongoDB )
        }
      })
      .then(() => {
        axios
          .get(`${authConfig.apiEndPoint}/${authConfig.apiMeEndpoint}`, {
            headers: {
             'Content-Type': 'application/json',
              Authorization: `Bearer ${window.localStorage.getItem(authConfig.storageTokenKeyName)!}`,
            }
          })
          .then(async response => {

            // Get client profile ID type = 2!!
            const profileId = getClientProfile( response.data.data.profiles )

            const returnUrl = router.query.returnUrl

            const storedToken = window.localStorage.getItem(authConfig.storageTokenKeyName)!;

            const myLines = await getUserProductLines( storedToken, profileId ),
                  myProductCategories = await getUserProductCategories( storedToken, profileId ),
                  myProducts = await getUserProducts( storedToken, profileId );

            const user = {
                  id: response.data.data.id,
                  id_profile: profileId,
                  email: response.data.data.email,
                  password: '',
                  username: response.data.data.username,
                  avatar: null,
                  fullName: `${response.data.data.first_name || ''} ${response.data.data.last_name || ''}`,
                  role: 'admin',
                  myLines: myLines,
                  myProductCategories: myProductCategories,
                  myProducts: myProducts
                }

            setUser( user );

            await window.localStorage.setItem('userData', JSON.stringify(user))

            const redirectURL = returnUrl && returnUrl !== '/' ? returnUrl : '/'
            
            router.replace(redirectURL as string)

          })
      })
      .catch(err => {
        if (errorCallback) errorCallback(err)
      })
  }

  const handleLogout = () => {
    setUser(null)
    setIsInitialized(false)
    window.localStorage.removeItem('userData')
    window.localStorage.removeItem(authConfig.storageTokenKeyName)
    router.push( '/login' );
  }

  const handleRegister = (params: RegisterParams, errorCallback?: ErrCallbackType) => {
    axios
      .post(authConfig.registerEndpoint, params)
      .then(res => {
        if (res.data.error) {
          if (errorCallback) errorCallback(res.data.error)
        } else {
          handleLogin({ username: params.username, password: params.password })
        }
      })
      .catch((err: { [key: string]: string }) => (errorCallback ? errorCallback(err) : null))
  }
  
  const values = {
    user,
    loading,
    setUser,
    setLoading,
    isInitialized,
    setIsInitialized,
    login: handleLogin,
    logout: handleLogout,
    register: handleRegister
  }
  
  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>
}

export { AuthContext, AuthProvider }
