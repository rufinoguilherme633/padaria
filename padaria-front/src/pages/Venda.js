import { useEffect, useState } from "react";
import Input from "../components/Input/Input";
import { listar_tipo_pagamento } from "../router/TipoPagamento";
export default function Venda() {
  const [listProdutos, setListProdutos] = useState([]);
  const [listTipoPagamento, setListTipoPagamento] = useState([]);
  const [venda, setVenda] = useState([]);

  useEffect(() => {
    const lista = async () => {
      const list = await listar_tipo_pagamento();
      setListTipoPagamento(list.data)
    };
    lista();
  }, []);
  return (
    <>
      <h1>Venda</h1>

      <Input
        type="text"
        id_input="search product"
        name="search"
        placeholder="search"
        text=""
        className=""
        onChange=""
      />

      <div>
        <Input
          type="text"
          id_input="search id cliente"
          name="search"
          placeholder="search"
          text=""
          className=""
          onChange=""
        />

        <select
          className=""
          value=""
          onChange={(e) =>
            setVenda({
              ...setVenda,
              id_tipo_pagamento: Number(e.target.value),
            })
          }
        >
          {listTipoPagamento.map((tp)=>
            <option key={tp.id} value={tp.id}>
              {tp.nome}
            </option>
          )}
        </select>
      </div>
    </>
  );
}
