export const contact = {
  phone: '573160252140', email:'cea_condusmart@hotmail.com',
  address:'Carrera 103, Apartadó, Antioquia',
  instagram:'https://www.instagram.com/cea_condusmart/',
  facebook:'https://www.facebook.com/profile.php?id=100092007995173'
}
export const chatFor = (phone:string) => (topic='los cursos de conducción') =>
  'https://wa.me/'+phone+'?text='+encodeURIComponent('Hola, ConduSmart. Quisiera información sobre '+topic+'.')
export const courses = [
  {code:'A2',slug:'licencia-moto-a2',name:'Moto',description:'Aprende a controlar la moto, tomar curvas y frenar con seguridad. Para motocicletas de cualquier cilindraje.'},
  {code:'B1',slug:'licencia-carro-b1',name:'Carro particular',description:'Practica arranques, parqueo y cambios de carril para conducir un vehículo de servicio particular.'},
  {code:'C1',slug:'licencia-c1',name:'Servicio público',description:'Prepárate para conducir taxis, camionetas y microbuses de servicio público con énfasis en la seguridad de tus pasajeros.'}
]
export const services = [
  ['Recategorización','¿Tienes B1 y quieres pasar a C1? Consulta los pasos para iniciar el curso de recategorización.'],
  ['Renovación','Si tu licencia está por vencer, consulta qué documentos necesitas y dónde realizar el trámite.'],
  ['Duplicado','Si perdiste tu licencia o te la robaron, te orientamos para solicitar un duplicado.'],
  ['Cambio de documento','¿Pasaste de tarjeta de identidad a cédula? Pregúntanos cómo actualizar tus datos.']
]
export function price(value?:number) {
  return value && value>0 ? new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(value) : ''
}
