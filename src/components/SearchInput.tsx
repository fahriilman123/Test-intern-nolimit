interface Props {
  searchText: string;
  setSearchText: (value: string) => void;
}

function SearchInput({ searchText, setSearchText }: Props) {
  return (
    <input
      type="text"
      placeholder="Search by name or email..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      style={{
        padding: 10,
        width: "100%",
        marginBottom: 20,
        borderRadius: 5,
      }}
    />
  );
}

export default SearchInput;
