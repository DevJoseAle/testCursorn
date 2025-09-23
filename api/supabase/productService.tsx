import { supabase } from "@/supabaseClient"
import { Tables } from "@/types/supabase-types";
interface ProductSupabaseResponse {
    data: Tables<'productos'> | null;
    error: any;
    success: boolean;
}

export const getProductByIdSupabase = async (id: string): Promise<ProductSupabaseResponse> => {
    try {
        const { data, error } = await supabase.from('productos').select('*').eq('codigo', id).single();

        if (error) {
            console.log(error)
            return {
                data: null,
                error: error,
                success: false

            }
        }

        if (data.length == 0) {
            return {
                data: null,
                error: false,
                success: true
            }
        }
        return {
            data: data,
            error: null,
            success: true
        }

    } catch (error) {
        console.log(error);
        return {
            data: null,
            error: error,
            success: false
        }

    }
}

export const insertProductSupabase = async (productCode: string, productTitle: string, productFamily: string) => {
    try {
        const { data, error } = await supabase
            .from('productos')
            .insert([
                {
                    codigo: productCode,
                    descripcion: productTitle,
                    familia: productFamily
                },
            ])
            .select()
        if (error) {
            return {
                success: false
            }
        }
        return {
            success: true
        }
    } catch (error) {
        return {
            success: false
        }
    }
}

export const updateProductSupabase = async (productCode: string, productTitle: string, productFamily: string)=>{
    try {
        const { data, error } = await supabase
            .from('productos')
            .update(
                {
                    descripcion: productTitle,
                    familia: productFamily
                },
            )
            .eq('codigo', productCode)
            .select()
        if (error) {
            return {
                success: false
            }
        }
        return {
            success: true
        }
    } catch (error) {
        return {
            success: false
        }
    }

}