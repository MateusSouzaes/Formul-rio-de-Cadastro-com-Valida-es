import React, { useState } from "react"; 
import {Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from "react-native";
import {globalStyles} from '../styles/globalStyles'

export default function Formulario(){

// Informações Pessoais
    const [nome, setNome] = useState('');
    const [nomeError, setNomeError] = useState('');
    
    const [dataNascimento, setDataNascimento] = useState('');
    const [dataNascimentoError, setDataNascimentoError] = useState('');
    
    const [cpf, setCpf] = useState('');
    const [cpfError, setCpfError] = useState('');
    
    const [telefoneFixo, setTelefoneFixo] = useState('');
    const [telefoneFixoError, setTelefoneFixoError] = useState('');
    
    const [celular, setCelular] = useState('');
    const [celularError, setCelularError] = useState('');

    console.log(nome);
    console.log(dataNascimento)
    console.log(cpf)
    console.log(telefoneFixo)

//INFORMAÇÕES COMPLEMENTARES
const [nomePai, setNomePai] = useState('');
const [nomePaiError, setNomePaiError] = useState('');

const [nomeMae, setNomeMae] = useState('');
const [nomeMaeError, setNomeMaeError] = useState('');

//ENDEREÇO 
const [cep, setCep] = useState('');
const [cepError, setCepError] = useState('');

const [endereco, setEndereco] = useState('');
const [enderecoError, setEnderecoError] = useState('');

const [numero, setNumero] = useState('');
const [numeroError, setNumeroError] = useState('');

const [complemento, setComplemento] = useState('');

// Complemento 
const [complementoError, setComplementoError] = useState('');

const [cidade, setCidade] = useState('');
const [cidadeError, setCidadeError] = useState('');

const [estado, setEstado] = useState('');
const [estadoError, setEstadoError] = useState('');

//  INFORMAÇÕES DA CONTA 
const [email, setEmail] = useState('');
const [emailError, setEmailError] = useState('');

const [senha, setSenha] = useState('');
const [senhaError, setSenhaError] = useState('');

const [confirmarSenha, setConfirmarSenha] = useState('');
const [confirmarSenhaError, setConfirmarSenhaError] = useState('');

const validarCPF = (cpf) => {
    const cpfLimpo = cpf.replace(/\D/g, ""); 
    if (cpfLimpo.length !== 11) return false;
  
    // Evita CPFs com todos os números iguais
    if (/^(\d)\1{10}$/.test(cpfLimpo)) return false;
  
    // Validar 1º dígito verificador
    let soma = 0;
    for (let i = 0; i < 9; i++) {
      soma += parseInt(cpfLimpo[i]) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    if (resto === 10) resto = 0;
    if (resto !== parseInt(cpfLimpo[9])) return false;
  
    // Validar 2º dígito verificador
    soma = 0;
    for (let i = 0; i < 10; i++) {
      soma += parseInt(cpfLimpo[i]) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10) resto = 0;
    if (resto !== parseInt(cpfLimpo[10])) return false;
  
    return true;
  };
  

    const validateForm = () =>{
        let isValid = true;

        if(!nome.trim()){

                setNomeError('Nome é obrigatório')
                isValid = false;
        }else if(nome.trim().split(" ").length < 2){
                setNomeError("Informe pelo menos nome e Sobrenome");
                isValid = false;
        } else {
            setNomeError("");
        }
        const dataRegex= /^(\d{2})\/(\d{2})\/(\d{4})$/;

        if(!dataNascimento.trim()){
            setDataNascimentoError("Data de nascimento é obrigatória");
            isValid = false;
        } else if(!dataRegex.test(dataNascimento)){
            setDataNascimentoError("Formato inválido. Use DD/MM/AAAA")
            isValid = false;
        }else {
            const [dia, mes, ano] = dataNascimento.split("/").map(Number);
            const dataValida = new Date(ano, mes - 1, dia);

            if(dataValida.getFullYear() !== ano || dataValida.getMonth() !== mes-1 || dataValida.getDate() !== dia){
                setDataNascimentoError("Data Inválida")
                isValid = false;
            }else {
                setDataNascimentoError("");
            }

        }

        if(!cpf.trim()){            
            setCpfError('cpf é obrigatório')
            isValid = false;
        }else if(!validarCPF(cpf)){
                setCpfError("CPF Inválido");
                isValid = false;
        } else {
        setCpfError("");
    }
        const telefoneFixoRegex = /^\(\d{2}\) \d{4}-\d{4}$/
        if(!telefoneFixo.trim()){
            setTelefoneFixoError("Telefone Fixo Obrigatorio")
            isValid = false;
        }else if(telefoneFixoRegex.test(telefoneFixo)){
            setTelefoneFixoError("Formato Inválido")
            isValid = false;
        }else {
            setTelefoneFixo("");
            isValid = false;
        }
        return isValid;


    };

    const handleSubmit = () => {
        if(validateForm()){
            const dados = { nome };
            console.log("Dados do formulário válidos", dados);
            Alert.alert("Sucesso!!!", "Formulário deu bom");
            alert("Sucesso!!!");

            setNome("");
        }else{
            Alert.alert("Erro", "Formulário Erro");
            alert("Erro em algum campo!!!");
        }
    };

    return(
        <ScrollView style={globalStyles.container}>
                <View style={globalStyles.scrollContent}>
                    <Text style={globalStyles.title}>Formulário</Text> 

                    {/*Informações Pessoais*/ }
                    <Text style={globalStyles.title}>Informações Pessoais</Text> 
                    <View style={globalStyles.inputContainer}>
                        <TextInput 
                        style={[globalStyles.input, nomeError && globalStyles.inputError]}
                        placeholder="Nome completo"
                        value={nome}
                        onChangeText={setNome}
                        ></TextInput>
                        {nomeError ? <Text style={globalStyles.errorText}>{nomeError}</Text> : null}

                         <TextInput 
                        style={[globalStyles.input, dataNascimentoError && globalStyles.inputError]}
                        placeholder="Data Nascimento DD/MM/AAAA"
                        value={dataNascimento}
                        onChangeText={setDataNascimento}
                        ></TextInput>
                        {dataNascimentoError ? <Text style={globalStyles.errorText}>{dataNascimentoError}</Text> : null}

                        <TextInput 
                        style={[globalStyles.input, cpfError && globalStyles.inputError]}
                        placeholder="CPF  XXX.XXX.XXX-XX"
                        value={cpf}
                        onChangeText={setCpf}
                        ></TextInput>
                         {cpfError ? <Text style={globalStyles.errorText}>{cpfError}</Text> : null}

                        <TextInput 
                        style={[globalStyles.input, telefoneFixoError && globalStyles.inputError]}
                        placeholder="Telefone Fixo (XX) XXXX-XXXX" 
                        value={telefoneFixo}
                        onChangeText={setTelefoneFixo}
                        ></TextInput>
                        {telefoneFixoError ? <Text style={globalStyles.errorText}>{telefoneFixoError}</Text> : null}

                        <TextInput 
                        style={[globalStyles.input, celularError && globalStyles.inputError]}
                        placeholder="Celular (XX) 9XXXX-XXXX" 
                        value={celular}
                        onChangeText={setCelular}
                        ></TextInput>
                        {celularError ? <Text style={globalStyles.errorText}>{celularError}</Text> : null}

                       
                    </View>
                    {/*Informações Complementares*/ }
                    <Text style={globalStyles.title}>Informações Complementares</Text>
                    <View style={globalStyles.inputContainer}>
                        <TextInput
                            style={[globalStyles.input, nomePaiError && globalStyles.inputError]}
                            placeholder="Nome do Pai"
                            value={nomePai}
                            onChangeText={setNomePai}
                        />

                        <TextInput
                            style={[globalStyles.input, nomeMaeError && globalStyles.inputError]}
                            placeholder="Nome da Mãe"
                            value={nomeMae}
                            onChangeText={setNomeMae}
                        />

                        {nomePaiError ? <Text style={globalStyles.errorText}>{nomePaiError}</Text> : null}
                        {nomeMaeError ? <Text style={globalStyles.errorText}>{nomeMaeError}</Text> : null}
                    </View>

                    {/*Endereço*/ }
                    <Text style={globalStyles.title}>Endereço</Text>
                    <View style={globalStyles.inputContainer}>
                        <TextInput
                            style={[globalStyles.input, cepError && globalStyles.inputError]}
                            placeholder="CEP"
                            value={cep}
                            onChangeText={setCep}
                        />

                        <TextInput
                            style={[globalStyles.input, enderecoError && globalStyles.inputError]}
                            placeholder="Endereço"
                            value={endereco}
                            onChangeText={setEndereco}
                        />

                        <TextInput
                            style={[globalStyles.input, numeroError && globalStyles.inputError]}
                            placeholder="Número"
                            value={numero}
                            onChangeText={setNumero}
                        />

                        <TextInput
                            style={globalStyles.input}
                            placeholder="Complemento"
                            value={complemento}
                            onChangeText={setComplemento}
                        />

                        <TextInput
                            style={[globalStyles.input, cidadeError && globalStyles.inputError]}
                            placeholder="Cidade"
                            value={cidade}
                            onChangeText={setCidade}
                        />

                        <TextInput
                            style={[globalStyles.input, estadoError && globalStyles.inputError]}
                            placeholder="Estado"
                            value={estado}
                            onChangeText={setEstado}
                        />

                        {cepError ? <Text style={globalStyles.errorText}>{cepError}</Text> : null}
                        {enderecoError ? <Text style={globalStyles.errorText}>{enderecoError}</Text> : null}
                        {numeroError ? <Text style={globalStyles.errorText}>{numeroError}</Text> : null}
                        {cidadeError ? <Text style={globalStyles.errorText}>{cidadeError}</Text> : null}
                        {estadoError ? <Text style={globalStyles.errorText}>{estadoError}</Text> : null}
                        </View>

                        <Text style={globalStyles.title}>Informações da Conta</Text>
                        <View style={globalStyles.inputContainer}>
                            <TextInput
                                style={[globalStyles.input, emailError && globalStyles.inputError]}
                                placeholder="E-mail"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />

                            <TextInput
                                style={[globalStyles.input, senhaError && globalStyles.inputError]}
                                placeholder="Senha"
                                value={senha}
                                onChangeText={setSenha}
                                secureTextEntry
                            />

                            <TextInput
                                style={[globalStyles.input, confirmarSenhaError && globalStyles.inputError]}
                                placeholder="Confirmar Senha"
                                value={confirmarSenha}
                                onChangeText={setConfirmarSenha}
                                secureTextEntry
                            />

                            {emailError ? <Text style={globalStyles.errorText}>{emailError}</Text> : null}
                            {senhaError ? <Text style={globalStyles.errorText}>{senhaError}</Text> : null}
                            {confirmarSenhaError ? <Text style={globalStyles.errorText}>{confirmarSenhaError}</Text> : null}
                        </View>                                       
                       
                    
                    
                    <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
                        <Text style={globalStyles.buttonText}>Enviar</Text>
                    </TouchableOpacity>

                </View>
        </ScrollView >
    )


   
}