import "./Skills.css"

function Skills(){

return (
<section id="skills" className="skills-core">
<h1>Core IT Skills</h1>
<div className="it-skills">
<div className="it-skills-a">
  <h3>Technical Support</h3>
  <ul>
    <li>L1 & L2 troubleshooting and incident resolution</li>
    <li>Remote user support and assistance</li>
    <li>Ticket management with SLA-based support</li>
    <li>Hardware and software issue diagnosis</li>
  </ul>
</div>

<div className="it-skills-b">
    <h3>Operating Systems</h3>
   
   <p>
    <ul>
    <li> Windows Server (installation, administration, troubleshooting)</li>
    <li>Windows 10 / 11</li>
    <li>Ubuntu Linux</li>
    <li> macOS</li>
    </ul>
   </p> 
   
</div>
<div className="it-skills-c">
    <h3>Networking</h3>
  <ul>
    <li> VLAN configuration and management</li>
    <li>UniFi Controller (APs, switches, monitoring)</li>
    <li> Cisco switches and routing basics</li>
    <li>DHCP & DNS management</li>
    <li>DNS Filtering</li>
    <li>Biostar network environments</li>
  </ul>
  
</div>

</div>
</section>
);
    
}

export default Skills;