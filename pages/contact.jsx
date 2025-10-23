import { Fragment, useCallback, useState, useContext, useEffect } from 'react';
import { useApolloClient } from '@apollo/client';
import { useSnackbar } from "notistack";
import { useRouter } from 'next/router';

import { Context } from '../components/App';
import Session from '../components/Session';
import ContactForm from "../components/Contact/ContactForm";
import { sendComment } from "../components/Queries/contact.graphql";
import useAnalyticsEventTracker from '../components/Analytics/useAnalyticsEventTracker';

/**
 * Página de contacto
 * Maneja toda la lógica de envío a n8n y GraphQL
 */
export default function Contact() {
  // Estados del formulario
  const [loading, setLoading] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    message: '',
  });
  const [shownMessage, setShownMessage] = useState(false);
  
  // Estados de los checkboxes
  const [txt, setTxt] = useState(false);
  const [form, setForm] = useState(false);

  // Hooks y contextos
  const apolloClient = useApolloClient();
  const { enqueueSnackbar } = useSnackbar();
  const { dictionary } = useContext(Context);
  const router = useRouter();
  const gaEventTracker = useAnalyticsEventTracker('Contact');

  /**
   * Manejador del checkbox de términos de texto
   */
  const handleTxtAccepted = useCallback((event) => {
    setTxt(event.target.checked);
  }, []);

  /**
   * Manejador del checkbox de términos de formulario
   */
  const handleFormAccepted = useCallback((event) => {
    setForm(event.target.checked);
  }, []);

  /**
   * Manejador de cambios en los campos del formulario
   */
  const handleInputChange = useCallback((event) => {
    setContactData(state => ({
      ...state,
      [event.target.name]: event.target.value
    }));
  }, []);

  /**
   * Función principal de envío
   * 1. Valida checkboxes
   * 2. Envía a webhook n8n
   * 3. Envía a GraphQL
   */
  const submitMessage = useCallback(async () => {
    // Validación de términos
    if (!txt || !form) {
      throw new Error(dictionary?.session?.acceptRequired || 'Debes aceptar los términos');
    }

    // 1. ENVÍO A N8N WEBHOOK
    try {
      const webhookResponse = await fetch('https://n8n.jasu.us/webhook/contact-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...contactData,
          timestamp: new Date().toISOString(),
          acceptedTerms: { 
            txt, 
            form 
          },
          userAgent: typeof window !== 'undefined' ? navigator.userAgent : 'server',
          language: typeof window !== 'undefined' ? navigator.language : 'unknown',
        }),
      });

      if (!webhookResponse.ok) {
        console.warn('Webhook n8n falló, continuando con GraphQL:', webhookResponse.status);
      } else {
        console.log('✅ Datos enviados exitosamente a n8n');
      }
    } catch (webhookError) {
      console.error('❌ Error al enviar a webhook n8n:', webhookError);
      // No lanzamos error, continuamos con GraphQL
    }

    // 2. ENVÍO A GRAPHQL (sistema original)
    const { errors, data } = await apolloClient.mutate({
      mutation: sendComment,
      variables: {
        input: contactData
      }
    });

    if (errors && errors.length > 0) {
      throw new Error(errors[0].message);
    }

    if (!data?.sendComment) {
      enqueueSnackbar(dictionary?.session?.contactError || 'Error al enviar', { variant: 'error' });
      return;
    }

    setShownMessage(true);
  }, [contactData, txt, form, apolloClient, dictionary, enqueueSnackbar]);

  /**
   * Manejador del evento submit del formulario
   */
  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    
    try {
      await submitMessage();
      
      // Analytics
      if (gaEventTracker) {
        gaEventTracker(contactData.name, contactData.message);
      }
      
      // Reset completo del formulario
      setContactData({
        name: '',
        email: '',
        phone: '',
        companyName: '',
        message: '',
      });
      setTxt(false);
      setForm(false);
      
    } catch (error) {
      console.error('Error en onSubmit:', error);
      enqueueSnackbar(error.toString(), { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  /**
   * Efecto para prellenar email desde query params
   */
  useEffect(() => {
    if (router.query.email) {
      setContactData(state => ({
        ...state,
        email: router.query.email
      }));
    }
  }, [router.query.email]);

  return (
    <Fragment>
      <script src="/js/gtag.js"></script>
      <Session.SessionPanel>
        {shownMessage ? 
          <Session.Message message={dictionary?.session?.signUpMessage || 'Mensaje enviado correctamente'} /> : 
          <ContactForm
            onSubmit={onSubmit}
            contactData={contactData}
            handleInputChange={handleInputChange}
            loading={loading}
            txt={txt}
            form={form}
            handleTxtAccepted={handleTxtAccepted}
            handleFormAccepted={handleFormAccepted}
          />
        }
      </Session.SessionPanel>
    </Fragment>
  );
}