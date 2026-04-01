import { useState, useEffect, useMemo } from "react";
import { supabase } from "../../lib/supabase";
import imageCompression from "browser-image-compression";
import {
  Trash2,
  Edit2,
  Plus,
  X,
  ChevronUp,
  Search,
  Image as ImageIcon,
  Upload,
  Loader,
  Save,
  CheckCircle,
  XCircle,
  Eye,
  EyeOff,
  Star,
  Clock,
} from "lucide-react";

const CATEGORIES = ["Peptides", "Peptide Blends", "Accessories"];
const STORAGE_BUCKET = "product-images";

// --- PINK LABS THEME COLORS ---
const PRIMARY = "#f24c82"; // Hot Pink
const TEXT_DARK = "#4a1d2e"; // Doll Text
const BORDER_COLOR = "#ffdae9"; // Soft Pink
const BG_LIGHT = "#fff5f8"; // Cute BG

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedProductId, setExpandedProductId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [isAddingNew, setIsAddingNew] = useState(false);

  const [newProductName, setNewProductName] = useState("");
  const [newProductCategory, setNewProductCategory] = useState("Peptides");
  const [newProductImage, setNewProductImage] = useState("");
  const [newProductDesc, setNewProductDesc] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("products")
      .select(`*, variants (*)`)
      .order("created_at", { ascending: false });

    if (data) setProducts(data);
    setLoading(false);
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm("Are you sure? This deletes the product and all variants."))
      return;
    await supabase.from("products").delete().eq("id", id);
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleCreateProduct = async () => {
    if (!newProductName) return alert("Product Name is required");

    const { data, error } = await supabase
      .from("products")
      .insert({
        name: newProductName,
        category: newProductCategory,
        image_url: newProductImage,
        description: newProductDesc,
        in_stock: true,
      })
      .select()
      .single();

    if (error) {
      alert("Error creating product: " + error.message);
    } else {
      setProducts([data, ...products]);
      setIsAddingNew(false);
      setNewProductName("");
      setNewProductImage("");
      setNewProductDesc("");
      setExpandedProductId(data.id);
    }
  };

  const handleImageUpload = async (file) => {
    if (!file) return;
    const options = {
      maxSizeMB: 0.5,
      maxWidthOrHeight: 1200,
      useWebWorker: true,
    };
    try {
      const compressedFile = await imageCompression(file, options);
      const fileExt = compressedFile.name.split(".").pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(filePath, compressedFile);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(filePath);
      return data.publicUrl;
    } catch (error) {
      alert("Upload failed: " + error.message);
      return null;
    }
  };

  const categoryCounts = useMemo(() => {
    const counts = { All: products.length };
    CATEGORIES.forEach((cat) => {
      counts[cat] = products.filter((p) => p.category === cat).length;
    });
    return counts;
  }, [products]);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const FilterTab = ({ label, count }) => {
    const isActive = activeCategory === label;
    return (
      <button
        onClick={() => setActiveCategory(label)}
        style={{
          ...styles.filterBtn,
          background: isActive ? PRIMARY : "white",
          color: isActive ? "white" : TEXT_DARK,
          borderColor: isActive ? PRIMARY : BORDER_COLOR,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span>{label}</span>
        <span
          style={{
            background: isActive ? "rgba(255, 255, 255, 0.25)" : BG_LIGHT,
            color: isActive ? "white" : TEXT_DARK,
            padding: "2px 8px",
            borderRadius: "12px",
            fontSize: "0.75rem",
            fontWeight: "bold",
            flexShrink: 0,
          }}
        >
          {count}
        </span>
      </button>
    );
  };

  return (
    <div>
      <div style={styles.header}>
        <h2
          style={{
            margin: 0,
            color: TEXT_DARK,
            fontSize: "2rem",
            fontFamily: "Fredoka, sans-serif",
          }}
        >
          Products
        </h2>
        <button
          onClick={() => setIsAddingNew(!isAddingNew)}
          style={styles.addBtn}
        >
          <Plus size={18} /> Add New Compound
        </button>
      </div>

      <div style={styles.controls}>
        <div style={styles.searchBox}>
          <Search size={20} color={PRIMARY} />
          <input
            placeholder="Search catalog..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        <div style={styles.filterGroup}>
          <FilterTab label="All" count={categoryCounts["All"]} />
          {CATEGORIES.map((c) => (
            <FilterTab key={c} label={c} count={categoryCounts[c]} />
          ))}
        </div>
      </div>

      {isAddingNew && (
        <div style={styles.newForm}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h3
              style={{
                margin: 0,
                color: TEXT_DARK,
                fontSize: "1.5rem",
                fontFamily: "Fredoka, sans-serif",
              }}
            >
              Create New Compound
            </h3>
            <button
              onClick={() => setIsAddingNew(false)}
              style={styles.iconBtn}
            >
              <X size={24} />
            </button>
          </div>
          <div style={styles.formGrid}>
            <div>
              <label style={styles.label}>Product Name</label>
              <input
                style={styles.input}
                value={newProductName}
                onChange={(e) => setNewProductName(e.target.value)}
                placeholder="e.g. Glow Serum"
              />
            </div>
            <div>
              <label style={styles.label}>Category</label>
              <select
                style={styles.input}
                value={newProductCategory}
                onChange={(e) => setNewProductCategory(e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <label style={styles.label}>Description</label>
              <textarea
                style={{ ...styles.input, height: "80px" }}
                value={newProductDesc}
                onChange={(e) => setNewProductDesc(e.target.value)}
                placeholder="Short description..."
              />
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <label style={styles.label}>Image</label>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <input
                  style={{ ...styles.input, flex: "1 1 250px" }}
                  value={newProductImage}
                  onChange={(e) => setNewProductImage(e.target.value)}
                  placeholder="Paste URL or upload..."
                />
                <label style={styles.uploadBtn}>
                  <Upload size={16} /> Upload
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={async (e) => {
                      const url = await handleImageUpload(e.target.files[0]);
                      if (url) setNewProductImage(url);
                    }}
                  />
                </label>
              </div>
              {newProductImage && (
                <img
                  src={newProductImage}
                  alt="Preview"
                  style={{
                    height: "80px",
                    marginTop: "10px",
                    borderRadius: "12px",
                    border: `2px solid ${BORDER_COLOR}`,
                  }}
                />
              )}
            </div>
          </div>
          <button onClick={handleCreateProduct} style={styles.saveBtn}>
            Save New Compound
          </button>
        </div>
      )}

      {loading ? (
        <div style={{ padding: "60px", textAlign: "center", color: PRIMARY }}>
          <Loader className="animate-spin mx-auto" size={40} />
        </div>
      ) : (
        <div style={styles.list}>
          {filteredProducts.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              isExpanded={expandedProductId === product.id}
              onToggle={() =>
                setExpandedProductId(
                  expandedProductId === product.id ? null : product.id,
                )
              }
              onDelete={() => handleDeleteProduct(product.id)}
              handleImageUpload={handleImageUpload}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ProductRow({
  product,
  isExpanded,
  onToggle,
  onDelete,
  handleImageUpload,
}) {
  const [variants, setVariants] = useState(product.variants || []);
  const [name, setName] = useState(product.name);
  const [image, setImage] = useState(product.image_url);
  const [isSaving, setIsSaving] = useState(false);
  const [inStock, setInStock] = useState(product.in_stock);

  useEffect(() => {
    setName(product.name);
    setImage(product.image_url);
    setInStock(product.in_stock);
  }, [product]);

  const handleToggleStock = async (e) => {
    e.stopPropagation();
    const newStatus = !inStock;
    setInStock(newStatus);
    const { error } = await supabase
      .from("products")
      .update({ in_stock: newStatus })
      .eq("id", product.id);
    if (error) {
      setInStock(!newStatus);
      alert("Failed to update stock status");
    }
  };

  const handleSaveDetails = async () => {
    setIsSaving(true);
    const { error: productError } = await supabase
      .from("products")
      .update({ name: name, image_url: image })
      .eq("id", product.id);
    if (productError) {
      alert("Failed to save product: " + productError.message);
      setIsSaving(false);
      return;
    }

    const variantPromises = variants.map((v) =>
      supabase
        .from("variants")
        .update({
          size_label: v.size_label,
          price: v.price,
          image_url: v.image_url,
          in_stock: v.in_stock,
          is_hidden: v.is_hidden,
          is_default: v.is_default || false,
          is_preorder: v.is_preorder || false,
        })
        .eq("id", v.id),
    );

    const results = await Promise.all(variantPromises);
    const failedVariant = results.find((r) => r.error);
    setIsSaving(false);
    if (failedVariant) {
      alert(
        "Product saved, but failed to save some variants: " +
          failedVariant.error.message,
      );
    } else {
      alert("All changes saved successfully! ✨");
    }
  };

  const addVariant = async () => {
    const { data } = await supabase
      .from("variants")
      .insert({
        product_id: product.id,
        size_label: "New Option",
        price: 10,
        in_stock: true,
        is_hidden: false,
        is_default: false,
        is_preorder: false,
      })
      .select()
      .single();
    if (data) setVariants([...variants, data]);
  };

  const updateVariantLocal = (id, field, value) => {
    if (field === "is_default" && value === true) {
      setVariants(
        variants.map((v) =>
          v.id === id
            ? { ...v, is_default: true }
            : { ...v, is_default: false },
        ),
      );
    } else {
      setVariants(
        variants.map((v) => (v.id === id ? { ...v, [field]: value } : v)),
      );
    }
  };

  const deleteVariant = async (id) => {
    if (!confirm("Are you sure you want to permanently delete this variant?"))
      return;
    setVariants(variants.filter((v) => v.id !== id));
    await supabase.from("variants").delete().eq("id", id);
  };

  return (
    <div style={styles.productCard}>
      <div style={styles.productHeader} onClick={onToggle}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div style={styles.imgThumbnail}>
            {image ? (
              <img src={image} alt={name} style={styles.img} />
            ) : (
              <ImageIcon size={24} color={BORDER_COLOR} />
            )}
          </div>
          <div>
            <h4
              style={{
                margin: 0,
                fontSize: "1.2rem",
                color: TEXT_DARK,
                fontWeight: "bold",
              }}
            >
              {name}
            </h4>
            <span style={styles.badge}>{product.category}</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={handleToggleStock}
            style={{
              ...styles.stockBtn,
              backgroundColor: inStock ? "#ecfdf5" : "#fef2f2",
              color: inStock ? "#059669" : "#e11d48",
              border: inStock ? "1px solid #a7f3d0" : "1px solid #fecdd3",
            }}
            title={
              inStock ? "Mark Product Out of Stock" : "Mark Product In Stock"
            }
          >
            {inStock ? (
              <>
                <CheckCircle size={16} /> Active
              </>
            ) : (
              <>
                <XCircle size={16} /> Inactive
              </>
            )}
          </button>
          <button style={styles.iconBtn}>
            {isExpanded ? <ChevronUp size={24} /> : <Edit2 size={24} />}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            style={{ ...styles.iconBtn, color: "#e11d48" }}
          >
            <Trash2 size={24} />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div style={styles.expandedPanel}>
          <div style={{ marginBottom: "30px", display: "grid", gap: "20px" }}>
            <div>
              <label style={styles.label}>Product Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={styles.input}
              />
            </div>
            <div>
              <label style={styles.label}>Main Image URL</label>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <input
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  style={{ ...styles.input, flex: "1 1 200px" }}
                />
                <label style={styles.uploadBtnSmall}>
                  <Upload size={16} style={{ marginRight: 8 }} /> Upload Image
                  <input
                    type="file"
                    hidden
                    onChange={async (e) => {
                      const url = await handleImageUpload(e.target.files[0]);
                      if (url) setImage(url);
                    }}
                  />
                </label>
              </div>
            </div>
            <button
              onClick={handleSaveDetails}
              style={{
                ...styles.saveBtn,
                width: "fit-content",
                padding: "14px 32px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                opacity: isSaving ? 0.7 : 1,
                marginTop: "10px",
              }}
              disabled={isSaving}
            >
              {isSaving ? (
                "Saving changes..."
              ) : (
                <>
                  <Save size={20} /> Save All Changes
                </>
              )}
            </button>
          </div>

          <h5
            style={{
              margin: "20px 0 15px 0",
              color: PRIMARY,
              borderTop: `2px solid ${BORDER_COLOR}`,
              paddingTop: "20px",
              fontSize: "1.2rem",
              fontWeight: "bold",
            }}
          >
            Variant Options
          </h5>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {variants.map((v) => (
              <VariantRow
                key={v.id}
                data={v}
                updateLocal={updateVariantLocal}
                onDelete={() => deleteVariant(v.id)}
                handleImageUpload={handleImageUpload}
              />
            ))}
            <button onClick={addVariant} style={styles.addVariantBtn}>
              <Plus size={18} /> Add New Size / Option
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function VariantRow({ data, updateLocal, onDelete, handleImageUpload }) {
  const isInStock = data.in_stock !== false;
  const isHidden = data.is_hidden === true;
  const isDefault = data.is_default === true;
  const isPreorder = data.is_preorder === true;

  const getToggleStyle = (
    isActive,
    activeText,
    activeBg,
    activeBorder,
    inactiveText,
    inactiveBg,
    inactiveBorder,
  ) => ({
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 16px",
    borderRadius: "9999px",
    fontSize: "0.85rem",
    fontWeight: "bold",
    cursor: "pointer",
    border: `1px solid ${isActive ? activeBorder : inactiveBorder}`,
    background: isActive ? activeBg : inactiveBg,
    color: isActive ? activeText : inactiveText,
    transition: "all 0.2s ease",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        padding: "20px",
        backgroundColor: isHidden
          ? "#f8fafc"
          : isDefault
            ? "#fefce8"
            : isPreorder
              ? "#fff7ed"
              : "white",
        opacity: isHidden ? 0.6 : 1,
        borderRadius: "20px",
        border: isDefault
          ? "2px solid #fde047"
          : isPreorder
            ? "2px solid #fdba74"
            : `1px solid ${BORDER_COLOR}`,
        transition: "all 0.2s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <input
          value={data.size_label}
          onChange={(e) => updateLocal(data.id, "size_label", e.target.value)}
          style={{ ...styles.inputSmall, flex: "1 1 120px" }}
          placeholder="Size/Name"
        />
        <input
          type="number"
          value={data.price}
          onChange={(e) => updateLocal(data.id, "price", e.target.value)}
          style={{ ...styles.inputSmall, flex: "1 1 80px" }}
          placeholder="Price ($)"
        />
        <input
          value={data.image_url || ""}
          onChange={(e) => updateLocal(data.id, "image_url", e.target.value)}
          style={{ ...styles.inputSmall, flex: "2 1 200px" }}
          placeholder="Image URL (Optional)"
        />
        <label style={{ ...styles.uploadBtnSmall, flex: "0 1 auto" }}>
          <Upload size={16} style={{ marginRight: 6 }} /> <span>Upload</span>
          <input
            type="file"
            hidden
            onChange={async (e) => {
              const url = await handleImageUpload(e.target.files[0]);
              if (url) updateLocal(data.id, "image_url", url);
            }}
          />
        </label>
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <button
          onClick={() => updateLocal(data.id, "in_stock", !isInStock)}
          style={getToggleStyle(
            isInStock,
            "#059669",
            "#ecfdf5",
            "#a7f3d0",
            "#e11d48",
            "#fef2f2",
            "#fecdd3",
          )}
        >
          {isInStock ? (
            <>
              <CheckCircle size={16} /> In Stock
            </>
          ) : (
            <>
              <XCircle size={16} /> Sold Out
            </>
          )}
        </button>

        <button
          onClick={() => updateLocal(data.id, "is_preorder", !isPreorder)}
          style={getToggleStyle(
            isPreorder,
            "#ea580c",
            "#ffedd5",
            "#fed7aa",
            TEXT_DARK,
            BG_LIGHT,
            BORDER_COLOR,
          )}
        >
          <Clock size={16} /> {isPreorder ? "Preorder: ON" : "Preorder: OFF"}
        </button>

        <button
          onClick={() => updateLocal(data.id, "is_default", true)}
          style={getToggleStyle(
            isDefault,
            "#ca8a04",
            "#fef9c3",
            "#fde047",
            TEXT_DARK,
            BG_LIGHT,
            BORDER_COLOR,
          )}
        >
          <Star size={16} fill={isDefault ? "#ca8a04" : "none"} />{" "}
          {isDefault ? "Default Size" : "Set Default"}
        </button>

        <button
          onClick={() => updateLocal(data.id, "is_hidden", !isHidden)}
          style={getToggleStyle(
            !isHidden,
            PRIMARY,
            BG_LIGHT,
            BORDER_COLOR,
            TEXT_DARK,
            "#f1f5f9",
            "#e2e8f0",
          )}
        >
          {isHidden ? (
            <>
              <EyeOff size={16} /> Hidden
            </>
          ) : (
            <>
              <Eye size={16} /> Visible
            </>
          )}
        </button>

        <button
          onClick={onDelete}
          title="Permanently Delete"
          style={{
            ...getToggleStyle(
              true,
              "#e11d48",
              "white",
              "#fecdd3",
              "#e11d48",
              "white",
              "#fecdd3",
            ),
            marginLeft: "auto",
          }}
        >
          <Trash2 size={16} /> Delete
        </button>
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    flexWrap: "wrap",
    gap: "12px",
  },
  addBtn: {
    background: PRIMARY,
    color: "white",
    border: "none",
    padding: "14px 24px",
    borderRadius: "9999px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontWeight: "bold",
    fontSize: "1rem",
    boxShadow: `0 4px 14px ${PRIMARY}40`,
  },
  controls: {
    display: "flex",
    gap: "16px",
    marginBottom: "24px",
    flexWrap: "wrap",
  },
  searchBox: {
    flex: "1 1 300px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "white",
    padding: "12px 20px",
    borderRadius: "24px",
    border: `2px solid ${BORDER_COLOR}`,
    boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
  },
  searchInput: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "1rem",
    color: TEXT_DARK,
    fontWeight: "500",
  },
  filterGroup: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    alignItems: "center",
  },
  filterBtn: {
    padding: "10px 20px",
    borderRadius: "9999px",
    fontSize: "0.9rem",
    fontWeight: "bold",
    cursor: "pointer",
    border: "2px solid",
    transition: "all 0.2s",
  },
  newForm: {
    background: "white",
    padding: "30px",
    borderRadius: "24px",
    marginBottom: "30px",
    border: `2px solid ${BORDER_COLOR}`,
    boxShadow: "0 10px 25px -5px rgba(242, 76, 130, 0.1)",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "24px",
    margin: "24px 0",
  },
  label: {
    display: "block",
    fontSize: "0.9rem",
    fontWeight: "bold",
    color: TEXT_DARK,
    marginBottom: "8px",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "16px",
    border: `2px solid ${BORDER_COLOR}`,
    boxSizing: "border-box",
    fontSize: "1rem",
    color: TEXT_DARK,
    background: BG_LIGHT,
    outline: "none",
  },
  uploadBtn: {
    background: PRIMARY,
    color: "white",
    padding: "14px 24px",
    borderRadius: "16px",
    cursor: "pointer",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    whiteSpace: "nowrap",
  },
  saveBtn: {
    background: PRIMARY,
    color: "white",
    border: "none",
    padding: "16px 32px",
    borderRadius: "9999px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "1.1rem",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    boxShadow: `0 4px 14px ${PRIMARY}40`,
  },
  list: { display: "flex", flexDirection: "column", gap: "20px" },
  productCard: {
    background: "white",
    borderRadius: "24px",
    border: `2px solid ${BORDER_COLOR}`,
    overflow: "hidden",
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)",
  },
  productHeader: {
    padding: "20px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
    flexWrap: "wrap",
    gap: "16px",
    background: "white",
  },
  imgThumbnail: {
    width: "64px",
    height: "64px",
    background: BG_LIGHT,
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    flexShrink: 0,
    border: `1px solid ${BORDER_COLOR}`,
  },
  img: { width: "100%", height: "100%", objectFit: "cover" },
  badge: {
    background: BG_LIGHT,
    color: PRIMARY,
    padding: "4px 12px",
    borderRadius: "8px",
    fontSize: "0.8rem",
    marginTop: "6px",
    display: "inline-block",
    fontWeight: "bold",
    border: `1px solid ${BORDER_COLOR}`,
  },
  iconBtn: {
    background: BG_LIGHT,
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    padding: "10px",
    color: TEXT_DARK,
    transition: "all 0.2s",
  },
  stockBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 16px",
    borderRadius: "9999px",
    fontSize: "0.9rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  expandedPanel: {
    background: BG_LIGHT,
    borderTop: `2px solid ${BORDER_COLOR}`,
    padding: "30px",
  },
  inputSmall: {
    padding: "12px",
    borderRadius: "12px",
    border: `2px solid ${BORDER_COLOR}`,
    fontSize: "0.95rem",
    boxSizing: "border-box",
    background: "white",
    color: TEXT_DARK,
    outline: "none",
  },
  addVariantBtn: {
    background: "white",
    border: `2px dashed ${PRIMARY}`,
    color: PRIMARY,
    padding: "16px",
    borderRadius: "20px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontWeight: "bold",
    marginTop: "10px",
    transition: "all 0.2s",
  },
  uploadBtnSmall: {
    background: "white",
    border: `2px solid ${BORDER_COLOR}`,
    color: TEXT_DARK,
    padding: "0 16px",
    borderRadius: "12px",
    fontSize: "0.9rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    fontWeight: "bold",
    height: "46px",
    whiteSpace: "nowrap",
  },
};
