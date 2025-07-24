import { Box, Typography, Button, TextField, FormLabel, makeStyles, CircularProgress } from "@material-ui/core";
import { Fragment, useContext } from "react";

import { Context } from "../App";
import { StyledButton, StyledTextField } from "../StyledComponents";

const useStyles = makeStyles((theme) => ({
    root: {
        display: 'flex',
        flexDirection: 'column',
        paddingInline: theme.spacing(2),
        marginBlock: theme.spacing(10),
        alignItems: 'stretch',
        width: '100%',
        [theme.breakpoints.up('md')]: {
            maxWidth: 600,
        },
        [theme.breakpoints.up('lg')]: {
            maxWidth: 800,
        },
    },
    title: {
        color: theme.palette.secondary.main,
        fontSize: 30,
        lineHeight: '60px',
        textAlign: 'center',

        [theme.breakpoints.up('sm')]: {

            fontSize: 35,
        }
    },
    terms: {
        background: 'white'
    },
    noticeC: {
        color: '#225D38'
    },
    noticeT: {
        fontWeight: 800
    },
    noticeP: {

        fontWeight: 500
    },
    noticeS: {
        width: "100%",
        height: "25px"
    }

}));

export default function Terms({ children }) {
    console.log('children', children)
    const classes = useStyles();
    const { dictionary } = useContext(Context);

    return (
        <Box className={classes.root}>
            <Typography variant="h1" component="h1" className={classes.title}>{dictionary.nav.terms}</Typography>
            <div>


                {
                    dictionary.nav.terms == 'Terms and conditions' ?

                        <div className="row text-justify {classes.terms}"  >


                            <b className={classes.noticeT}>

                                1. Messaging Frequency
                            </b>

                            <div className="col-12 mt-3 {classes.noticeP}">
                                You will receive up to 5 SMS messages per week.
                            </div>

                            <hr className="mt-3 mb-3" />
                            <b className={classes.noticeT}>

                                2. Opt-in Process
                            </b>

                            <div className="col-12 mt-3 {classes.noticeP}">

                                To subscribe to SMS alerts, text 'JOIN' to +13056994113.
                                The confirmation will be "You’ve successfully subscribed to JASU SMS alerts".
                            </div>

                            <hr className="mt-3 mb-3" />
                            <b className={classes.noticeT}>

                                3. Opt-out Process
                            </b>

                            <div className="col-12 mt-3 {classes.noticeP}">
                                Simple Opt-out Method: Users should be able to easily opt-out of receiving messages at any time. You should provide clear instructions on how to unsubscribe, such as "Text 'STOP' to +13056994113 to opt out."
                                <br></br>
                                Automatic Unsubscription: Make it clear that users who text "STOP" or similar keywords will be automatically unsubscribed, and they will receive a confirmation message indicating that they will no longer receive SMS messages. 
                                <br></br>
                                Cancellation confirmation: "You have unsubscribed and will no longer receive messages from JASU."
                                <br></br>
                                Alternative Opt-out Method: In addition to SMS opt-out, you may also allow email or web-based unsubscription, e.g., "To stop receiving messages, reply with 'STOP'."
                            </div>

                            <hr className="mt-3 mb-3" />
                            <b className={classes.noticeT}>

                                4. Link to Privacy Policy
                            </b>

                            <div className="col-12 mt-3 {classes.noticeP}">


                                For more details, please review our  <a href="https://jasu.us/en/notice"  >Privacy Policy</a>.
                            </div>

                            <hr className="mt-3 mb-3" />
                            <b className={classes.noticeT}>

                                5. Other Legal Information
                            </b>

                            <div className="col-12 mt-3 {classes.noticeP}">

                            Any service interruptions or delays in messaging are not the responsibility of the provider.
                            <br></br>
                            The terms and conditions may be updated and will be notified
                            </div>

                            <hr className="mt-3 mb-3" />

                        </div>



                        :
                        <div className="row text-justify {classes.terms}"  >


                            <b className={classes.noticeT}>

                                1. Frecuencia de los mensajes
                            </b>

                            <div className="col-12 mt-3 {classes.noticeP}">

                                Recibirá a  hasta 5 mensajes SMS por semana.
                            </div>

                            <hr className="mt-3 mb-3" />
                            <b className={classes.noticeT}>

                                2. Proceso de suscripción
                            </b>

                            <div className="col-12 mt-3 {classes.noticeP}">

                                Para suscribirse a las alertas por SMS, envíe un mensaje de texto con la palabra 'JOIN' al +13056994113 .

                                La confirmación sera, "Se ha suscrito correctamente a las alertas por SMS de JASU"

                            </div>

                            <hr className="mt-3 mb-3" />
                            <b className={classes.noticeT}>

                                3. Proceso de cancelación de suscripción
                            </b>

                            <div className="col-12 mt-3 {classes.noticeP}">

                                Proceso de cancelación de suscripción
                                Método de cancelación de suscripción simple: los usuarios deben poder cancelar fácilmente la recepción de mensajes en cualquier momento.
                                <br></br>
                                 Debe proporcionar instrucciones claras sobre cómo cancelar la suscripción, como "Envíe un mensaje de texto con la palabra 'STOP' al +13056994113 para cancelar la suscripción".
                                Cancelación automática de la suscripción: deje en claro que los usuarios que envíen un mensaje de texto con la palabra "STOP" o palabras clave similares serán cancelados automáticamente y recibirán un mensaje de confirmación que indica que ya no recibirán mensajes SMS. 
                                <br></br>
                                
                                Confirmación de cancelación: "Ha cancelado su suscripción y ya no recibirá mensajes de JASU".
                                <br></br>
                                Método alternativo de cancelación de suscripción: además de la cancelación de suscripción por SMS, también puede permitir la cancelación de la suscripción por correo electrónico o por Internet, por ejemplo, "Para dejar de recibir mensajes, responda con 'STOP' ".
                            </div>

                            <hr className="mt-3 mb-3" />
                            <b className={classes.noticeT}>

                                4. Enlace a la Política de privacidad
                            </b>

                            <div className="col-12 mt-3 {classes.noticeP}">

                                Para mas detalles, revise nuestra  <a href="https://jasu.us/en/notice">politica de privacidad</a>.

                            </div>

                            <hr className="mt-3 mb-3" />
                            <b className={classes.noticeT}>

                                5. Otra información legal
                            </b>

                            <div className="col-12 mt-3 {classes.noticeP}">
                            Las posibles interrupciones del servicio o demoras en la mensajeria el proveedor no es responsable de tales problemas.
                            <br></br>
                            Los terminos y condiciones pueden actualizarse  y seran notificados
                            </div>

                            <hr className="mt-3 mb-3" />

                        </div>



                }


            </div>


        </Box>
    );
};
